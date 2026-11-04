import { INVESTMENT_TYPE_OPTIONS } from '@/features/investment/constants/investment.constants'
import {
  InvestmentGeneralFormSchema,
  investmentWizardFormOptions,
} from '@/features/investment/forms/investment-wizard.form'
import { withForm } from '@/hooks/form'
import { Button } from '@/shared/components/ui/button'
import {
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
import { FieldGroup } from '@/shared/components/ui/field'

export const Step1Form = withForm({
  ...investmentWizardFormOptions,
  props: {
    step: 0,
    setStep: (() => {}) as (step: number) => void,
    mode: 'create' as 'create' | 'edit',
  },
  render: function Render({ form, step, setStep, mode }) {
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
              <DialogTitle>
                {mode === 'create' ? 'Add Investment' : 'Edit Investment'}
              </DialogTitle>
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
                    disabled={mode === 'edit'}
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
