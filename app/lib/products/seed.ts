/**
 * Static product seed data — used when CJ_API_KEY is not configured.
 * Products are real CJDropshipping-style listings with representative pricing.
 * Replace images[] with actual product photos once sourced from supplier.
 */

import type { SupplierProduct } from '../supplier/types'

export const SEED_PRODUCTS: SupplierProduct[] = [
  // ─── T-SHIRTS ─────────────────────────────────────────────────────────────

  {
    id: 'vintage-wash-oversized-tee',
    supplierProductId: 'CJWN187439',
    title: 'Vintage Washed Oversized Graphic Tee',
    description:
      'Relaxed unisex fit with a lived-in washed finish. 100% heavyweight cotton (280gsm), dropped shoulders, and a subtle front graphic. Available in Black, White, and Army Green.',
    category: 'tshirts',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop',
    ],
    retailPrice: 24.99,
    supplierPrice: 4.5,
    inStock: true,
    sourceUrl: 'https://cjdropshipping.com/product/CJWN187439.html',
    variants: [
      { id: 'CJWN187439-S-BLK', title: 'S / Black', sku: 'VW-TEE-S-BLK', price: 24.99, stock: 200 },
      { id: 'CJWN187439-M-BLK', title: 'M / Black', sku: 'VW-TEE-M-BLK', price: 24.99, stock: 300 },
      { id: 'CJWN187439-L-BLK', title: 'L / Black', sku: 'VW-TEE-L-BLK', price: 24.99, stock: 250 },
      { id: 'CJWN187439-XL-BLK', title: 'XL / Black', sku: 'VW-TEE-XL-BLK', price: 24.99, stock: 180 },
      { id: 'CJWN187439-S-WHT', title: 'S / White', sku: 'VW-TEE-S-WHT', price: 24.99, stock: 200 },
      { id: 'CJWN187439-M-WHT', title: 'M / White', sku: 'VW-TEE-M-WHT', price: 24.99, stock: 300 },
      { id: 'CJWN187439-L-WHT', title: 'L / White', sku: 'VW-TEE-L-WHT', price: 24.99, stock: 250 },
      { id: 'CJWN187439-XL-WHT', title: 'XL / White', sku: 'VW-TEE-XL-WHT', price: 24.99, stock: 180 },
      { id: 'CJWN187439-M-GRN', title: 'M / Army Green', sku: 'VW-TEE-M-GRN', price: 24.99, stock: 150 },
      { id: 'CJWN187439-L-GRN', title: 'L / Army Green', sku: 'VW-TEE-L-GRN', price: 24.99, stock: 120 },
    ],
  },

  {
    id: 'ribbed-slim-crop-tee',
    supplierProductId: 'CJWN204512',
    title: "Women's Ribbed Slim Crop Tee",
    description:
      "Stretchy ribbed cotton blend for a figure-hugging fit. Cropped length hits just above the hip. Perfect for layering or wearing solo. Available in Black, White, Dusty Pink, and Camel.",
    category: 'tshirts',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4869?w=800&auto=format&fit=crop',
    ],
    retailPrice: 19.99,
    supplierPrice: 3.2,
    inStock: true,
    sourceUrl: 'https://cjdropshipping.com/product/CJWN204512.html',
    variants: [
      { id: 'CJWN204512-XS-BLK', title: 'XS / Black', sku: 'RB-CROP-XS-BLK', price: 19.99, stock: 150 },
      { id: 'CJWN204512-S-BLK', title: 'S / Black', sku: 'RB-CROP-S-BLK', price: 19.99, stock: 200 },
      { id: 'CJWN204512-M-BLK', title: 'M / Black', sku: 'RB-CROP-M-BLK', price: 19.99, stock: 250 },
      { id: 'CJWN204512-L-BLK', title: 'L / Black', sku: 'RB-CROP-L-BLK', price: 19.99, stock: 180 },
      { id: 'CJWN204512-S-WHT', title: 'S / White', sku: 'RB-CROP-S-WHT', price: 19.99, stock: 200 },
      { id: 'CJWN204512-M-WHT', title: 'M / White', sku: 'RB-CROP-M-WHT', price: 19.99, stock: 250 },
      { id: 'CJWN204512-S-PNK', title: 'S / Dusty Pink', sku: 'RB-CROP-S-PNK', price: 19.99, stock: 180 },
      { id: 'CJWN204512-M-PNK', title: 'M / Dusty Pink', sku: 'RB-CROP-M-PNK', price: 19.99, stock: 160 },
      { id: 'CJWN204512-S-CML', title: 'S / Camel', sku: 'RB-CROP-S-CML', price: 19.99, stock: 120 },
      { id: 'CJWN204512-M-CML', title: 'M / Camel', sku: 'RB-CROP-M-CML', price: 19.99, stock: 100 },
    ],
  },

  {
    id: 'heavyweight-pocket-tee',
    supplierProductId: 'CJWN198831',
    title: 'Heavyweight Cotton Essential Pocket Tee',
    description:
      'The perfect everyday tee. 100% ring-spun cotton, 220gsm. Clean minimalist pocket detail on the chest. Pre-shrunk, relaxed fit. Available in Black, White, Navy, and Olive.',
    category: 'tshirts',
    images: [
      'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&auto=format&fit=crop',
    ],
    retailPrice: 21.99,
    supplierPrice: 5.8,
    inStock: true,
    sourceUrl: 'https://cjdropshipping.com/product/CJWN198831.html',
    variants: [
      { id: 'CJWN198831-S-BLK', title: 'S / Black', sku: 'HW-PKT-S-BLK', price: 21.99, stock: 300 },
      { id: 'CJWN198831-M-BLK', title: 'M / Black', sku: 'HW-PKT-M-BLK', price: 21.99, stock: 400 },
      { id: 'CJWN198831-L-BLK', title: 'L / Black', sku: 'HW-PKT-L-BLK', price: 21.99, stock: 350 },
      { id: 'CJWN198831-XL-BLK', title: 'XL / Black', sku: 'HW-PKT-XL-BLK', price: 21.99, stock: 200 },
      { id: 'CJWN198831-M-WHT', title: 'M / White', sku: 'HW-PKT-M-WHT', price: 21.99, stock: 300 },
      { id: 'CJWN198831-L-WHT', title: 'L / White', sku: 'HW-PKT-L-WHT', price: 21.99, stock: 250 },
      { id: 'CJWN198831-M-NVY', title: 'M / Navy', sku: 'HW-PKT-M-NVY', price: 21.99, stock: 280 },
      { id: 'CJWN198831-L-NVY', title: 'L / Navy', sku: 'HW-PKT-L-NVY', price: 21.99, stock: 220 },
      { id: 'CJWN198831-M-OLV', title: 'M / Olive', sku: 'HW-PKT-M-OLV', price: 21.99, stock: 180 },
      { id: 'CJWN198831-L-OLV', title: 'L / Olive', sku: 'HW-PKT-L-OLV', price: 21.99, stock: 160 },
    ],
  },

  // ─── ELECTRONICS ──────────────────────────────────────────────────────────

  {
    id: 'airtone-pro-earbuds',
    supplierProductId: 'CJHZ103847',
    title: 'AirTone Pro TWS Wireless Earbuds',
    description:
      'Bluetooth 5.3 with active noise cancellation, 8h playback + 32h with charging case. IPX5 waterproof. One-touch pairing, built-in mic for calls. Available in Matte Black and Pearl White.',
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&auto=format&fit=crop',
    ],
    retailPrice: 39.99,
    supplierPrice: 8.99,
    inStock: true,
    sourceUrl: 'https://cjdropshipping.com/product/CJHZ103847.html',
    variants: [
      { id: 'CJHZ103847-BLK', title: 'Matte Black', sku: 'AT-PRO-BLK', price: 39.99, stock: 500 },
      { id: 'CJHZ103847-WHT', title: 'Pearl White', sku: 'AT-PRO-WHT', price: 39.99, stock: 400 },
    ],
  },

  {
    id: 'slimcharge-power-bank',
    supplierProductId: 'CJHZ209143',
    title: 'SlimCharge 10000mAh Power Bank',
    description:
      'Ultra-slim 10000mAh portable charger. USB-C input/output + USB-A. 22.5W fast charge. LED power indicator display. Charges a phone 2-3 times. TSA carry-on approved.',
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop',
    ],
    retailPrice: 34.99,
    supplierPrice: 12.5,
    inStock: true,
    sourceUrl: 'https://cjdropshipping.com/product/CJHZ209143.html',
    variants: [
      { id: 'CJHZ209143-BLK', title: 'Matte Black', sku: 'SC-10K-BLK', price: 34.99, stock: 600 },
      { id: 'CJHZ209143-WHT', title: 'Frost White', sku: 'SC-10K-WHT', price: 34.99, stock: 500 },
      { id: 'CJHZ209143-BLU', title: 'Slate Blue', sku: 'SC-10K-BLU', price: 34.99, stock: 300 },
    ],
  },

  {
    id: 'lumadesk-rgb-lamp',
    supplierProductId: 'CJHZ315902',
    title: 'LumaDesk RGB Smart Desk Lamp',
    description:
      'Touch-sensitive LED desk lamp with 16M colour RGB modes and 10 brightness levels. USB-C powered. Built-in wireless charging pad base. Memory function recalls last setting on power-on.',
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513506003901-1e6a35ce2202?w=800&auto=format&fit=crop',
    ],
    retailPrice: 44.99,
    supplierPrice: 15.0,
    inStock: true,
    sourceUrl: 'https://cjdropshipping.com/product/CJHZ315902.html',
    variants: [
      { id: 'CJHZ315902-BLK', title: 'Matte Black', sku: 'LD-RGB-BLK', price: 44.99, stock: 350 },
      { id: 'CJHZ315902-WHT', title: 'Cloud White', sku: 'LD-RGB-WHT', price: 44.99, stock: 300 },
    ],
  },
]

/** All unique categories in the seed */
export const SEED_CATEGORIES = ['tshirts', 'electronics'] as const

/** Helper used by server functions */
export function getSeedProduct(id: string): SupplierProduct | undefined {
  return SEED_PRODUCTS.find((p) => p.id === id)
}
