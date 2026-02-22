/**
 * CJDropshipping supplier client
 * API docs: https://developers.cjdropshipping.com/api2.0/v1/
 *
 * Requires:
 *   CJ_EMAIL    - your CJDropshipping account email
 *   CJ_API_KEY  - from CJ developer console
 */

import type {
  SupplierClient,
  SupplierProduct,
  CreateOrderInput,
  SupplierOrderResult,
} from './types'
import { SEED_PRODUCTS } from '../products/seed'

const CJ_BASE = 'https://developers.cjdropshipping.com/api2.0'

interface CJTokenResponse {
  code: number
  message: string
  result: {
    accessToken: string
    accessTokenExpiryDate: string
    refreshToken: string
    refreshTokenExpiryDate: string
  }
}

interface CJProductResponse {
  pid: string
  productNameEn: string
  productSku: string
  sellPrice: string
  productWeight: string
  productImage: string
  categoryId: string
  variants: Array<{
    vid: string
    variantSku: string
    variantSellPrice: string
    variantProperty: string
    variantStock: number
  }>
}

export class CJSupplier implements SupplierClient {
  private email: string
  private apiKey: string
  private accessToken: string | null = null
  private tokenExpiry: Date | null = null

  constructor({ email, apiKey }: { email: string; apiKey: string }) {
    this.email = email
    this.apiKey = apiKey
  }

  private isConfigured(): boolean {
    return Boolean(this.email && this.apiKey)
  }

  private async getToken(): Promise<string> {
    if (this.accessToken && this.tokenExpiry && this.tokenExpiry > new Date()) {
      return this.accessToken
    }

    const res = await fetch(`${CJ_BASE}/v1/authentication/getAccessToken`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: this.email, password: this.apiKey }),
    })

    const data: CJTokenResponse = await res.json()

    if (data.code !== 200) {
      throw new Error(`CJ auth failed: ${data.message}`)
    }

    this.accessToken = data.result.accessToken
    this.tokenExpiry = new Date(data.result.accessTokenExpiryDate)
    return this.accessToken
  }

  private async fetch<T>(path: string, params?: Record<string, string>): Promise<T> {
    const token = await this.getToken()
    const url = new URL(`${CJ_BASE}${path}`)
    if (params) {
      Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
    }

    const res = await fetch(url.toString(), {
      headers: {
        'CJ-Access-Token': token,
        'Content-Type': 'application/json',
      },
    })

    const data = await res.json()
    if (data.code !== 200) throw new Error(`CJ API error: ${data.message}`)
    return data.result as T
  }

  private mapProduct(raw: CJProductResponse, category: 'tshirts' | 'electronics'): SupplierProduct {
    const supplierPrice = parseFloat(raw.sellPrice) || 0
    // Simple markup: 2.5x for tshirts, 3x for electronics
    const markup = category === 'tshirts' ? 2.5 : 3.0
    const retailPrice = Math.ceil(supplierPrice * markup * 100) / 100

    return {
      id: raw.productSku.toLowerCase().replace(/\s+/g, '-'),
      supplierProductId: raw.pid,
      title: raw.productNameEn,
      description: '',
      category,
      images: [raw.productImage],
      retailPrice,
      supplierPrice,
      inStock: raw.variants.some((v) => v.variantStock > 0),
      sourceUrl: `https://cjdropshipping.com/product/${raw.pid}.html`,
      variants: raw.variants.map((v) => ({
        id: v.vid,
        title: v.variantProperty,
        sku: v.variantSku,
        price: retailPrice,
        stock: v.variantStock,
      })),
    }
  }

  async getProducts(category?: 'tshirts' | 'electronics'): Promise<SupplierProduct[]> {
    // Fall back to seed data when API keys aren't configured
    if (!this.isConfigured()) {
      return category ? SEED_PRODUCTS.filter((p) => p.category === category) : SEED_PRODUCTS
    }

    const categoryMap = { tshirts: '3\\d+', electronics: '200\\d+' }
    const query = category === 'tshirts' ? 'tshirt' : 'electronics'
    const raw = await this.fetch<{ list: CJProductResponse[] }>('/v1/product/list', {
      productNameEn: query,
      pageNum: '1',
      pageSize: '20',
    })

    return raw.list.map((p) => this.mapProduct(p, category ?? 'electronics'))
  }

  async getProduct(supplierProductId: string): Promise<SupplierProduct | null> {
    if (!this.isConfigured()) {
      return SEED_PRODUCTS.find((p) => p.supplierProductId === supplierProductId) ?? null
    }

    const raw = await this.fetch<CJProductResponse>('/v1/product/query', {
      pid: supplierProductId,
    })

    const category = raw.categoryId.startsWith('3') ? 'tshirts' : ('electronics' as const)
    return this.mapProduct(raw, category)
  }

  async searchProducts(query: string): Promise<SupplierProduct[]> {
    if (!this.isConfigured()) {
      const q = query.toLowerCase()
      return SEED_PRODUCTS.filter(
        (p) => p.title.toLowerCase().includes(q) || p.category.includes(q),
      )
    }

    const raw = await this.fetch<{ list: CJProductResponse[] }>('/v1/product/list', {
      productNameEn: query,
      pageNum: '1',
      pageSize: '10',
    })

    return raw.list.map((p) => this.mapProduct(p, 'electronics'))
  }

  async createOrder(order: CreateOrderInput): Promise<SupplierOrderResult> {
    if (!this.isConfigured()) {
      console.warn('[CJSupplier] No API keys — order not forwarded to supplier:', order.shopOrderId)
      return { supplierOrderId: '', status: 'pending', error: 'Supplier not configured' }
    }

    const token = await this.getToken()

    const res = await fetch(`${CJ_BASE}/v1/shopping/order/createOrder`, {
      method: 'POST',
      headers: {
        'CJ-Access-Token': token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orderNumber: order.shopOrderId,
        shippingZip: order.shippingAddress.postalCode,
        shippingCountry: order.shippingAddress.country,
        shippingCountryCode: order.shippingAddress.country,
        shippingProvince: order.shippingAddress.state,
        shippingCity: order.shippingAddress.city,
        shippingAddress: order.shippingAddress.line1,
        shippingAddress2: order.shippingAddress.line2 ?? '',
        shippingCustomerName: order.customerName,
        shippingPhone: '',
        products: order.lineItems.map((item) => ({
          vid: item.variantId,
          quantity: item.quantity,
        })),
      }),
    })

    const data = await res.json()

    if (data.code !== 200) {
      return { supplierOrderId: '', status: 'error', error: data.message }
    }

    return {
      supplierOrderId: data.result.orderId,
      status: 'processing',
    }
  }
}
