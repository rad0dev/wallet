import { withForm } from '@/hooks/form'
import { Button } from '@/shared/components/ui/button'
import {
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
import { FieldGroup } from '@/shared/components/ui/field'

import { createInvestmentFormOptions } from '../../forms/create-investment-form.options'
import { InvestmentGeneralFormSchema } from '../../schemas/create-investment-form.schema'
import { INVESTMENT_TYPE_OPTIONS } from '../constants/investment.constants'

export const Step1Form = withForm({
  ...createInvestmentFormOptions,
  props: {
    step: 0,
    setStep: (() => {}) as (step: number) => void,
  },
  render: function Render({ form, step, setStep }) {
    return (
      <form.FormGroup
        name="general"
        validators={{
          onDynamic: InvestmentGeneralFormSchema,
        }}
        onGroupSubmit={() => {
          setStep(step + 1)
        }}
        onGroupSubmitInvalid={() => {
          // Just like a form, you can also handle invalid submits at the group level, which is useful for multi-step wizards to prevent going to the next step if the current step is invalid
        }}
      >
        {(formGroup) => (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              formGroup.handleSubmit()
            }}
            className="contents"
          >
            <DialogHeader>
              <DialogTitle>Add Investment</DialogTitle>
            </DialogHeader>
            <FieldGroup>
              <form.AppField name="general.name">
                {(field) => <field.InputField label="Name" />}
              </form.AppField>
              <form.AppField name="general.type">
                {(field) => (
                  <field.SelectField
                    options={INVESTMENT_TYPE_OPTIONS}
                    label="Type"
                    placeholder="Type"
                  />
                )}
              </form.AppField>
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <form.AppForm>
                <form.SubmitButton label="Continue" />
              </form.AppForm>
            </DialogFooter>
          </form>
        )}
      </form.FormGroup>
    )
  },
})
