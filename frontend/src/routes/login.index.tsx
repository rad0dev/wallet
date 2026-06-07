import { createFileRoute } from '@tanstack/react-router'

import { LoginForm } from '@/features/Login/components/LoginForm'

export const Route = createFileRoute('/login/')({
  component: LoginPage,
})

function LoginPage() {
  return (
    <>
      <LoginForm />
    </>
  )
}
