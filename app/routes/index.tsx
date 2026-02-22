import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/start'
import { ProductCard } from '~/components/ProductCard'
import { Header } from '~/components/Header'
import { supplier } from '~/lib/supplier'

const getFeaturedProducts = createServerFn({ method: 'GET' }).handler(async () => {
  return supplier.getProducts()
})

export const Route = createFileRoute('/')({
  loader: () => getFeaturedProducts(),
  component: HomePage,
})

function HomePage() {
  const products = Route.useLoaderData()

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4">
              Free worldwide shipping
            </p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Quality Goods.<br />Direct to You.
            </h1>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Premium T-Shirts and Electronics sourced from verified suppliers.
              No middlemen. Competitive prices.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary bg-indigo-600 hover:bg-indigo-700">
                Shop All Products
              </Link>
              <Link to="/products" search={{ category: 'tshirts' }} className="btn-secondary border-white/30 text-white hover:bg-white/10">
                Browse T-Shirts
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
            <p className="text-gray-500 mt-2">Handpicked from our catalogue</p>
          </div>
          <Link to="/products" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              {
                icon: '🚚',
                title: 'Free Shipping',
                desc: 'Standard shipping on all orders. Expedited options available at checkout.',
              },
              {
                icon: '✅',
                title: 'Verified Suppliers',
                desc: 'All products sourced from CJDropshipping-verified manufacturers.',
              },
              {
                icon: '🔒',
                title: 'Secure Checkout',
                desc: 'Stripe-powered payments. Your card details are never stored.',
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center">
                <span className="text-4xl mb-4">{item.icon}</span>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} DropShip Store. Built with TanStack Start + Supabase + Stripe.
        </div>
      </footer>
    </div>
  )
}
