import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Header } from '~/components/Header'

// Layout route for /products and /products/:productId
export const Route = createFileRoute('/products')({
  component: () => (
    <div className="min-h-screen">
      <Header />
      <Outlet />
    </div>
  ),
})
