import { createFileRoute, Link } from '@tanstack/react-router'
import { z } from 'zod'
import { getProducts } from '~/server/products'
import { ProductCard } from '~/components/ProductCard'

const searchSchema = z.object({
  category: z.enum(['tshirts', 'electronics']).optional(),
})

export const Route = createFileRoute('/products/')({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ category: search.category }),
  loader: ({ deps }) => getProducts({ data: { category: deps.category } }),
  component: ProductsPage,
})

function ProductsPage() {
  const products = Route.useLoaderData()
  const { category } = Route.useSearch()

  const categoryLabel = category === 'tshirts'
    ? 'T-Shirts'
    : category === 'electronics'
      ? 'Electronics'
      : 'All Products'

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb + Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{categoryLabel}</h1>

        {/* Category Tabs */}
        <div className="flex gap-3 flex-wrap">
          {[
            { label: 'All', value: undefined },
            { label: 'T-Shirts', value: 'tshirts' as const },
            { label: 'Electronics', value: 'electronics' as const },
          ].map((tab) => (
            <Link
              key={tab.label}
              to="/products"
              search={tab.value ? { category: tab.value } : {}}
              className={[
                'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                category === tab.value
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
              ].join(' ')}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Grid */}
      {products.length === 0 ? (
        <div className="text-center py-24 text-gray-400">No products found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  )
}
