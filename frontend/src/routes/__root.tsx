import type { AuthContextValue } from '@/shared/context/AuthContext'

import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import { Footer } from '@/shared/components/layout/Footer'
import { Navbar } from '@/shared/components/layout/Navbar'

interface MyRouterContext {
  // The ReturnType of your useAuth hook or the value of your AuthContext
  auth: AuthContextValue
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: () => {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex flex-col flex-1 pt-27 pb-16">
          <Outlet />
          <TanStackRouterDevtools />
        </main>
        <Footer />
      </div>
    )
  },
})
