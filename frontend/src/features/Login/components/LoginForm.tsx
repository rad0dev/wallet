import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'

export function LoginForm() {
  return (
    <div className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            Welcome back
          </h1>
          <p className="text-muted-foreground text-sm">
            Sign in to track your savings
          </p>
        </div>

        <form className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm font-medium">
              Email address
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              className="bg-secondary border-border/50 focus:border-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              className="bg-secondary border-border/50 focus:border-primary"
            />
          </div>

          <Button type="submit" className="w-full mt-2">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  )
}
