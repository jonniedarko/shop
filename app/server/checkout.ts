import { createServerFn } from '@tanstack/start'
import { z } from 'zod'
import { createStripeClient } from '~/lib/stripe'
import { createServerSupabaseClient } from '~/lib/supabase/server'
import { supplier } from '~/lib/supplier'

const CartItemSchema = z.object({
  productId: z.string(),
  supplierProductId: z.string(),
  variantId: z.string(),
  title: z.string(),
  variantTitle: z.string(),
  image: z.string(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive(),
})

const CreateCheckoutSchema = z.object({
  items: z.array(CartItemSchema).min(1),
  successUrl: z.string().url(),
  cancelUrl: z.string().url(),
})

export type CartItem = z.infer<typeof CartItemSchema>

/**
 * Creates a Stripe Checkout Session and returns the redirect URL.
 */
export const createCheckoutSession = createServerFn({ method: 'POST' })
  .validator((data: unknown) => CreateCheckoutSchema.parse(data))
  .handler(async ({ data }) => {
    const stripe = createStripeClient()

    const lineItems: import('stripe').Stripe.Checkout.SessionCreateParams.LineItem[] =
      data.items.map((item) => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.title,
            description: item.variantTitle,
            images: [item.image],
            metadata: {
              productId: item.productId,
              supplierProductId: item.supplierProductId,
              variantId: item.variantId,
            },
          },
          unit_amount: Math.round(item.unitPrice * 100), // cents
        },
        quantity: item.quantity,
      }))

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      shipping_address_collection: { allowed_countries: ['US', 'CA', 'GB', 'AU'] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: { amount: 0, currency: 'usd' },
            display_name: 'Standard Shipping',
            delivery_estimate: {
              minimum: { unit: 'business_day', value: 10 },
              maximum: { unit: 'business_day', value: 20 },
            },
          },
        },
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: { amount: 1499, currency: 'usd' },
            display_name: 'Expedited Shipping',
            delivery_estimate: {
              minimum: { unit: 'business_day', value: 5 },
              maximum: { unit: 'business_day', value: 10 },
            },
          },
        },
      ],
      success_url: `${data.successUrl}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: data.cancelUrl,
      metadata: {
        itemCount: String(data.items.length),
      },
    })

    return { sessionId: session.id, url: session.url }
  })

/**
 * Called on the success page — verifies the Stripe session, saves the order
 * to Supabase, and fires a fulfillment order to the supplier.
 */
export const confirmOrder = createServerFn({ method: 'POST' })
  .validator((data: unknown) => z.object({ sessionId: z.string() }).parse(data))
  .handler(async ({ data }) => {
    const stripe = createStripeClient()
    const supabaseClient = createServerSupabaseClient()

    const session = await stripe.checkout.sessions.retrieve(data.sessionId, {
      expand: ['line_items', 'line_items.data.price.product'],
    })

    if (session.payment_status !== 'paid') {
      throw new Error('Payment not completed')
    }

    // Idempotency — return existing order if already saved
    const { data: existing } = await supabaseClient
      .from('orders')
      .select('id, status')
      .eq('stripe_session_id', data.sessionId)
      .maybeSingle()

    if (existing) return { orderId: existing.id, status: existing.status }

    const shipping = session.shipping_details
    const shippingAddress = shipping?.address
      ? {
          name: shipping.name ?? '',
          line1: shipping.address.line1 ?? '',
          line2: shipping.address.line2 ?? undefined,
          city: shipping.address.city ?? '',
          state: shipping.address.state ?? '',
          postalCode: shipping.address.postal_code ?? '',
          country: shipping.address.country ?? '',
        }
      : null

    const lineItems = session.line_items?.data ?? []

    const items = lineItems.map((li) => {
      const product = li.price?.product as import('stripe').Stripe.Product | null
      const meta = product?.metadata ?? {}
      return {
        productId: meta['productId'] ?? '',
        supplierProductId: meta['supplierProductId'] ?? '',
        variantId: meta['variantId'] ?? '',
        title: product?.name ?? li.description ?? '',
        variantTitle: meta['variantTitle'] ?? '',
        image: product?.images?.[0] ?? '',
        quantity: li.quantity ?? 1,
        unitPrice: li.price?.unit_amount ?? 0,
        totalPrice: li.amount_total ?? 0,
      }
    })

    const subtotal = items.reduce((sum, i) => sum + i.totalPrice, 0)
    const shippingCost = session.shipping_cost?.amount_total ?? 0

    const { data: order, error: orderError } = await supabaseClient
      .from('orders')
      .insert({
        stripe_session_id: data.sessionId,
        stripe_payment_intent: typeof session.payment_intent === 'string'
          ? session.payment_intent
          : session.payment_intent?.id ?? null,
        status: 'paid',
        customer_email: session.customer_details?.email ?? '',
        customer_name: session.customer_details?.name ?? null,
        shipping_address: shippingAddress,
        items,
        subtotal,
        shipping: shippingCost,
        total: subtotal + shippingCost,
      })
      .select('id')
      .single()

    if (orderError || !order) throw new Error(orderError?.message ?? 'Failed to save order')

    // Fire supplier fulfillment order (non-blocking — log errors but don't fail)
    if (shippingAddress) {
      try {
        const supplierResult = await supplier.createOrder({
          shopOrderId: order.id,
          customerName: shippingAddress.name,
          customerEmail: session.customer_details?.email ?? '',
          shippingAddress: {
            line1: shippingAddress.line1,
            line2: shippingAddress.line2,
            city: shippingAddress.city,
            state: shippingAddress.state,
            postalCode: shippingAddress.postalCode,
            country: shippingAddress.country,
          },
          lineItems: items.map((i) => ({
            supplierProductId: i.supplierProductId,
            variantId: i.variantId,
            quantity: i.quantity,
          })),
        })

        await supabaseClient.from('supplier_orders').insert({
          order_id: order.id,
          supplier: 'cj',
          supplier_order_id: supplierResult.supplierOrderId || null,
          status: supplierResult.status,
          items,
          error: supplierResult.error ?? null,
        })
      } catch (err) {
        console.error('[confirmOrder] supplier order failed:', err)
        await supabaseClient.from('supplier_orders').insert({
          order_id: order.id,
          supplier: 'cj',
          supplier_order_id: null,
          status: 'error',
          items,
          error: String(err),
        })
      }
    }

    return { orderId: order.id, status: 'paid' }
  })
