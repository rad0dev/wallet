import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '@/features/Homepage/components/Hero'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <Hero />
    </>
  )
}
