/**
 * Active supplier — swap this import to change suppliers.
 * Every supplier must implement the SupplierClient interface from ./types.
 *
 * Example swap:
 *   import { AliExpressSupplier } from './aliexpress'
 *   export const supplier = new AliExpressSupplier({ appKey: ..., appSecret: ... })
 */

import { CJSupplier } from './cj'
export type { SupplierClient, SupplierProduct, ProductVariant, CreateOrderInput, SupplierOrderResult } from './types'

export const supplier = new CJSupplier({
  email: process.env['CJ_EMAIL'] ?? '',
  apiKey: process.env['CJ_API_KEY'] ?? '',
})
