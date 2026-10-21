import type { HTMLInputTypeAttribute, ReactNode } from 'react'

import { useSelector } from '@tanstack/react-form'

import { useFieldContext } from '@/hooks/form-context.tsx'
import { Field, FieldError, FieldLabel } from '@/shared/components/ui/field'
import { InputGroup, InputGroupInput } from '@/shared/components/ui/input-group'

export function InputField({
  label,
  type,
  children,
}: {
  label: string
  type?: HTMLInputTypeAttribute
  children?: ReactNode
}) {
  const field = useFieldContext<string>()
  const errors = useSelector(field.store, (state) => state.meta.errors)

  return (
    <Field>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id={field.name}
          value={field.state.value}
          onChange={(e) => field.handleChange(e.target.value)}
          onBlur={field.handleBlur}
          type={type}
          aria-invalid={errors && errors.length > 0 ? true : undefined}
        />
        {children}
      </InputGroup>
      <FieldError errors={errors} />
    </Field>
  )
}
