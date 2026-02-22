/**
 * Auto-generated types from Supabase schema.
 * Regenerate with: npm run db:generate
 * (requires Supabase CLI and a linked project)
 */

export interface Database {
  public: {
    Tables: {
      orders: {
        Row: {
          id: string
          stripe_session_id: string
          stripe_payment_intent: string | null
          status: 'pending' | 'paid' | 'fulfilling' | 'shipped' | 'cancelled'
          customer_email: string
          customer_name: string | null
          shipping_address: ShippingAddress | null
          items: OrderItem[]
          subtotal: number      // cents
          shipping: number      // cents
          total: number         // cents
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['orders']['Row'], 'id' | 'created_at' | 'updated_at'> & {
          id?: string
        }
        Update: Partial<Database['public']['Tables']['orders']['Insert']>
      }
      supplier_orders: {
        Row: {
          id: string
          order_id: string
          supplier: string
          supplier_order_id: string | null
          status: 'pending' | 'processing' | 'shipped' | 'error'
          items: OrderItem[]
          error: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['supplier_orders']['Row'], 'id' | 'created_at' | 'updated_at'> & {
          id?: string
        }
        Update: Partial<Database['public']['Tables']['supplier_orders']['Insert']>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}

export interface ShippingAddress {
  name: string
  line1: string
  line2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface OrderItem {
  productId: string
  supplierProductId: string
  variantId: string
  title: string
  variantTitle: string
  image: string
  quantity: number
  unitPrice: number   // cents
  totalPrice: number  // cents
}
