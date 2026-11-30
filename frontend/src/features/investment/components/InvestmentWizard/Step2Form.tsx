import type { InvestmentType } from '@wallet/contracts/investment'

import { useSelector } from '@tanstack/react-form'

import { INVESTMENT_TYPE_LABELS } from '@/features/investment/constants/investment.constants'
import {
  getDetailsIssues,
  investmentWizardFormOptions,
} from '@/features/investment/forms/investment-wizard.form'
import { withForm } from '@/hooks/form'
import { Button } from '@/shared/components/ui/button'
import {
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
import { FieldGroup } from '@/shared/components/ui/field'

import { DepositDetailsFields } from './DepositDetailsFields'
import { GovernmentBondDetailsFields } from './GovernmentBondDetailsFields'
import { SavingsAccountDetailsFields } from './SavingsAccountDetailsFields'

const DETAILS_FIELDS = {
  DEPOSIT: DepositDetailsFields,
  SAVINGS_ACCOUNT: SavingsAccountDetailsFields,
  GOVERNMENT_BOND: GovernmentBondDetailsFields,
} satisfies Record<InvestmentType, unknown>

export const Step2Form = withForm({
  ...investmentWizardFormOptions,
  props: {
    step: 1,
    setStep: (() => {}) as (step: number) => void,
    mode: 'create' as 'create' | 'edit',
    error: null as string | null,
  },
  render: function Render({ form, step, setStep, mode, error }) {
    const type = useSelector(form.store, (state) => state.values.general.type)
    const DetailsFields = DETAILS_FIELDS[type]

    return (
      <form.FormGroup
        name="details"
        validators={{
          onDynamic: ({ value }) => {
            const issues = getDetailsIssues(type, value)
            console.log(issues)
            if (!issues.length) return undefined

            return {
              fields: Object.fromEntries(
                issues.map((issue) => [issue.path.join('.'), [issue]])
              ),
            }
          },
        }}
        onGroupSubmit={() => {
          form.handleSubmit()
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
                {mode === 'create' ? 'Add' : 'Edit'}{' '}
                {INVESTMENT_TYPE_LABELS[type]}
              </DialogTitle>
            </DialogHeader>
            <FieldGroup>
              <DetailsFields form={form} />
            </FieldGroup>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(step - 1)}
              >
                Back
              </Button>
              <form.AppForm>
                <form.SubmitButton
                  label={mode === 'create' ? 'Create' : 'Save'}
                />
              </form.AppForm>
            </DialogFooter>
          </form>
        )}
      </form.FormGroup>
    )
  },
})
