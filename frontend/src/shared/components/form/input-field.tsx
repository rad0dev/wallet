import type { ComponentPropsWithoutRef } from 'react'

import { useSelector } from '@tanstack/react-form'

import { useFieldContext } from '@/hooks/form-context.tsx'
import { Field, FieldError, FieldLabel } from '@/shared/components/ui/field'
import { InputGroup, InputGroupInput } from '@/shared/components/ui/input-group'

export function InputField({
  label,
  type,
  children,
  disabled,
  readOnly,
}: {
  label?: string
} & Pick<
  ComponentPropsWithoutRef<'input'>,
  'disabled' | 'readOnly' | 'children' | 'type'
>) {
  const field = useFieldContext<string>()
  const errors = useSelector(field.store, (state) => state.meta.errors)

  return (
    <Field>
      {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
      <InputGroup>
        <InputGroupInput
          id={field.name}
          value={field.state.value}
          onChange={(e) => {
            field.handleChange(e.target.value)
          }}
          onBlur={field.handleBlur}
          type={type}
          aria-invalid={errors && errors.length > 0 ? true : undefined}
          disabled={disabled}
          readOnly={readOnly}
        />
        {children}
      </InputGroup>
      <FieldError errors={errors} />
    </Field>
  )
}
