import { Link } from '@tanstack/react-router'

import walletLogo from '@/assets/wallet-dark.svg'

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              className="flex items-center gap-2.5"
            >
              <img src={walletLogo} alt="wallet" width={32} height={32} />
              <span className="font-semibold">wallet</span>
            </Link>
            <span className="hidden sm:block text-sm text-muted-foreground border-l border-border/50 pl-6">
              Track your savings
            </span>
          </div>

          <p className="text-sm text-muted-foreground">
            © 2026 wallet. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
