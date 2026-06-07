import type { ComponentProps } from 'react'

function Container({ children }: ComponentProps<'div'>) {
  return <div className="mx-auto max-w-7xl px-6">{children}</div>
}

export { Container }
