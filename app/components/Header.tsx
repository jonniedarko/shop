import { Link } from '@tanstack/react-router'
import { useCart } from './CartProvider'

export function Header() {
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold tracking-tight text-gray-900">
            dropship<span className="text-indigo-600">.</span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/products"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              activeProps={{ className: 'text-gray-900' }}
            >
              All Products
            </Link>
            <Link
              to="/products"
              search={{ category: 'tshirts' }}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              T-Shirts
            </Link>
            <Link
              to="/products"
              search={{ category: 'electronics' }}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Electronics
            </Link>
          </nav>

          {/* Cart */}
          <Link to="/cart" className="relative flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
            </svg>
            Cart
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
