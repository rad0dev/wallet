import { createFileRoute } from '@tanstack/react-router'

import { Homepage } from '@/features/Homepage/components/Homepage'

export const Route = createFileRoute('/')({
  component: Homepage,
})
