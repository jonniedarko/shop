import { createFileRoute, notFound } from '@tanstack/react-router'
import { useState } from 'react'
import { getProduct } from '~/server/products'
import { useCart } from '~/components/CartProvider'
import type { ProductVariant } from '~/lib/supplier/types'

export const Route = createFileRoute('/products/$productId')({
  loader: async ({ params }) => {
    const product = await getProduct({ data: { id: params.productId } })
    if (!product) throw notFound()
    return product
  },
  component: ProductDetailPage,
  notFoundComponent: () => (
    <div className="max-w-7xl mx-auto px-4 py-24 text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h2>
      <p className="text-gray-500">This product may have been removed or is unavailable.</p>
    </div>
  ),
})

function ProductDetailPage() {
  const product = Route.useLoaderData()
  const { addItem } = useCart()
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants[0] ?? null,
  )
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)

  function handleAddToCart() {
    if (!selectedVariant) return
    addItem({
      productId: product.id,
      supplierProductId: product.supplierProductId,
      variantId: selectedVariant.id,
      title: product.title,
      variantTitle: selectedVariant.title,
      image: product.images[0] ?? '',
      quantity: 1,
      unitPrice: selectedVariant.price,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50">
            <img
              src={product.images[activeImage] ?? product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={[
                    'w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors',
                    activeImage === i ? 'border-indigo-600' : 'border-transparent',
                  ].join(' ')}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="text-sm font-medium text-indigo-600 uppercase tracking-wide mb-2">
            {product.category === 'tshirts' ? 'T-Shirts' : 'Electronics'}
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.title}</h1>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-gray-900">
              ${(selectedVariant?.price ?? product.retailPrice).toFixed(2)}
            </span>
            <span className="text-sm text-gray-400 line-through">
              ${(product.supplierPrice * 4).toFixed(2)}
            </span>
            <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
              Save {Math.round((1 - product.retailPrice / (product.supplierPrice * 4)) * 100)}%
            </span>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

          {/* Variant selector */}
          {product.variants.length > 0 && (
            <div className="mb-8">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                {selectedVariant ? `Selected: ${selectedVariant.title}` : 'Select option'}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    disabled={variant.stock === 0}
                    className={[
                      'px-4 py-2 rounded-lg border text-sm font-medium transition-colors',
                      variant.stock === 0
                        ? 'border-gray-200 text-gray-300 cursor-not-allowed line-through'
                        : selectedVariant?.id === variant.id
                          ? 'border-gray-900 bg-gray-900 text-white'
                          : 'border-gray-300 text-gray-700 hover:border-gray-900',
                    ].join(' ')}
                  >
                    {variant.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={!selectedVariant || selectedVariant.stock === 0 || added}
            className="btn-primary w-full text-center mb-4"
          >
            {added ? '✓ Added to Cart' : 'Add to Cart'}
          </button>

          {/* Shipping note */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span>🚚</span>
              <span>Standard shipping: 10–20 business days</span>
            </div>
            <div className="flex items-center gap-2">
              <span>⚡</span>
              <span>Expedited shipping available at checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🔒</span>
              <span>Secure checkout via Stripe</span>
            </div>
          </div>

          {/* Supplier link (optional transparency) */}
          <a
            href={product.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 text-xs text-gray-400 hover:text-gray-600 underline"
          >
            View supplier listing →
          </a>
        </div>
      </div>
    </main>
  )
}
