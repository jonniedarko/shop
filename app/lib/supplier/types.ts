// Shared supplier interface — swap implementations in index.ts

export interface ProductVariant {
  id: string
  title: string    // e.g. "M / Black"
  sku: string
  price: number    // retail price in USD
  stock: number
}

export interface SupplierProduct {
  id: string                  // our internal slug/id
  supplierProductId: string   // supplier's native ID
  title: string
  description: string
  category: 'tshirts' | 'electronics'
  images: string[]
  retailPrice: number         // marked-up price we charge
  supplierPrice: number       // what we pay the supplier
  variants: ProductVariant[]
  inStock: boolean
  sourceUrl: string           // link to supplier listing
}

export interface CreateOrderLineItem {
  supplierProductId: string
  variantId: string
  quantity: number
}

export interface CreateOrderInput {
  shopOrderId: string
  customerName: string
  customerEmail: string
  shippingAddress: {
    line1: string
    line2?: string
    city: string
    state: string
    postalCode: string
    country: string
  }
  lineItems: CreateOrderLineItem[]
}

export interface SupplierOrderResult {
  supplierOrderId: string
  status: 'pending' | 'processing' | 'shipped' | 'error'
  trackingNumber?: string
  estimatedDelivery?: string
  error?: string
}

// The interface every supplier client must implement.
// To swap supplier: create a new class implementing this, update index.ts.
export interface SupplierClient {
  /** Fetch all products by category (falls back to seed data if unconfigured) */
  getProducts(category?: 'tshirts' | 'electronics'): Promise<SupplierProduct[]>
  /** Fetch a single product by supplier product ID */
  getProduct(supplierProductId: string): Promise<SupplierProduct | null>
  /** Search products by keyword */
  searchProducts(query: string): Promise<SupplierProduct[]>
  /** Place a fulfillment order with the supplier */
  createOrder(order: CreateOrderInput): Promise<SupplierOrderResult>
}
