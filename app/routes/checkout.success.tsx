import { createFileRoute, Link } from '@tanstack/react-router'
import { z } from 'zod'
import { confirmOrder } from '~/server/checkout'
import { Header } from '~/components/Header'
import { useCart } from '~/components/CartProvider'
import { useEffect } from 'react'

const searchSchema = z.object({
  session_id: z.string().optional(),
})

export const Route = createFileRoute('/checkout/success')({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ sessionId: search.session_id }),
  loader: async ({ deps }) => {
    if (!deps.sessionId) return { orderId: null, status: null }
    try {
      return await confirmOrder({ data: { sessionId: deps.sessionId } })
    } catch {
      return { orderId: null, status: null }
    }
  },
  component: SuccessPage,
})

function SuccessPage() {
  const { orderId, status } = Route.useLoaderData()
  const { clearCart } = useCart()

  // Clear client cart once order is confirmed
  useEffect(() => {
    if (orderId) clearCart()
  }, [orderId])

  if (!orderId) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="max-w-xl mx-auto px-4 py-24 text-center">
          <div className="text-5xl mb-6">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Something went wrong</h2>
          <p className="text-gray-500 mb-8">
            We couldn't confirm your order. If payment was taken, contact support with your email.
          </p>
          <Link to="/" className="btn-primary inline-block">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">Order Confirmed!</h1>
        <p className="text-gray-500 mb-2">
          Thank you for your purchase. A confirmation email is on its way.
        </p>
        <p className="text-xs text-gray-400 mb-10 font-mono bg-gray-50 px-3 py-1.5 rounded-lg inline-block">
          Order ID: {orderId}
        </p>

        <div className="bg-gray-50 rounded-2xl p-6 text-left mb-10 space-y-3">
          <h3 className="font-semibold text-gray-900 mb-3">What happens next?</h3>
          {[
            'Your order has been forwarded to our supplier for fulfilment.',
            'Standard shipping takes 10–20 business days.',
            "You'll receive tracking info once your order ships.",
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <p className="text-sm text-gray-600">{step}</p>
            </div>
          ))}
        </div>

        <Link to="/products" className="btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
