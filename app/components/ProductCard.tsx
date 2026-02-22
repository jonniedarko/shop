import { Link } from '@tanstack/react-router'
import type { SupplierProduct } from '~/lib/supplier/types'

interface Props {
  product: SupplierProduct
}

export function ProductCard({ product }: Props) {
  const image = product.images[0] ?? 'https://placehold.co/600x600?text=No+Image'

  return (
    <Link to="/products/$productId" params={{ productId: product.id }} className="product-card block">
      <div className="aspect-square overflow-hidden bg-gray-50">
        <img
          src={image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-indigo-600 uppercase tracking-wide mb-1">
          {product.category === 'tshirts' ? 'T-Shirts' : 'Electronics'}
        </p>
        <h3 className="font-semibold text-gray-900 leading-snug mb-2 line-clamp-2">
          {product.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            ${product.retailPrice.toFixed(2)}
          </span>
          {product.inStock ? (
            <span className="text-xs text-green-600 font-medium">In Stock</span>
          ) : (
            <span className="text-xs text-red-500 font-medium">Out of Stock</span>
          )}
        </div>
      </div>
    </Link>
  )
}
