import { Link } from '@tanstack/react-router'
import { Button } from '@/shared/components/ui/button'
import { useAuth } from '@/shared/context/AuthContext'
import { useNavigate } from '@tanstack/react-router'
import walletLogo from '@/assets/wallet.svg'
import hamburgerImg from '@/assets/hamburger.svg'

export function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const navItems = user ? [{ label: 'Dashboard', href: '/dashboard' }] : []

  async function handleLogout() {
    try {
      await logout()
      navigate({ to: '/' })
    } catch {
      // setError('Invalid email or password.')
    } finally {
      // setIsLoading(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={walletLogo} alt="wallet" width={36} height={36} />
          <span className="text-xl font-semibold tracking-tight">wallet</span>
        </Link>
        {navItems.length > 0 && (
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <Button variant="ghost" size="lg" onClick={logout}>
              Logout
            </Button>
          ) : (
            <>
              <Button size="lg" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button variant="ghost" size="lg" asChild>
                <Link to="/register">Register</Link>
              </Button>
            </>
          )}
        </div>

        <button className="md:hidden p-2">
          <img src={hamburgerImg} width={24} height={24} />
        </button>
      </nav>
    </header>
  )
}
