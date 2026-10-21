import type { HTMLInputTypeAttribute } from 'react'

import { useSelector } from '@tanstack/react-form'

import { useFieldContext } from '@/hooks/form-context.tsx'
import { Field, FieldError, FieldLabel } from '@/shared/components/ui/field'
import { Input } from '@/shared/components/ui/input'

export function InputField({
  label,
  type,
}: {
  label: string
  type?: HTMLInputTypeAttribute
}) {
  const field = useFieldContext<string>()
  const errors = useSelector(field.store, (state) => state.meta.errors)

  return (
    <Field>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Input
        id={field.name}
        value={field.state.value}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
        type={type}
        aria-invalid={errors && errors.length > 0 ? true : undefined}
      />
      <FieldError errors={errors} />
    </Field>
  )
}
