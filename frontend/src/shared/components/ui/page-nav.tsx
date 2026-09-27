import type { ReactNode } from 'react'

export function PageNav({ children }: { children: ReactNode }) {
  return <div className="flex items-center justify-between">{children}</div>
}
