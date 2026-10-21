import { createFormHook } from '@tanstack/react-form'

import { DateField } from '@/shared/components/form/date-field'
import { InputField } from '@/shared/components/form/input-field'
import { SelectField } from '@/shared/components/form/select-field'
import { Button } from '@/shared/components/ui/button'

import { fieldContext, formContext, useFormContext } from './form-context.tsx'

function SubmitButton({ label }: { label: string }) {
  const form = useFormContext()
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button type="submit" disabled={isSubmitting}>
          {label}
        </Button>
      )}
    </form.Subscribe>
  )
}

export const { useAppForm, withForm, withFieldGroup } = createFormHook({
  fieldComponents: {
    InputField,
    SelectField,
    DateField,
  },
  formComponents: {
    SubmitButton,
  },
  fieldContext,
  formContext,
})
