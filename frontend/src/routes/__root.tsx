import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Navbar } from '@/shared/components/layout/Navbar'
import { Footer } from '@/shared/components/layout/Footer'

export const Route = createRootRoute({
  component: () => {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex flex-col flex-1">
          <Outlet />
          <TanStackRouterDevtools />
        </main>
        <Footer />
      </div>
    )
  },
})
