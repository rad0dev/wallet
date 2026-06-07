import { createFileRoute } from '@tanstack/react-router'

import { RegisterForm } from '@/features/Register/components/RegisterForm'

export const Route = createFileRoute('/register/')({
  component: RegisterPage,
})

function RegisterPage() {
  return (
    <>
      <RegisterForm />
    </>
  )
}
