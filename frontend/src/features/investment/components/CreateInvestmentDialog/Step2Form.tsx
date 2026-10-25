import type { InvestmentType } from '@wallet/contracts/investment'

import { useSelector } from '@tanstack/react-form'

import { INVESTMENT_TYPE_LABELS } from '@/features/investment/constants/investment.constants'
import {
  createInvestmentFormOptions,
  getDetailsIssues,
} from '@/features/investment/forms/create-investment.form'
import { withForm } from '@/hooks/form'
import { Button } from '@/shared/components/ui/button'
import {
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
import { FieldGroup } from '@/shared/components/ui/field'

import { DepositDetailsFields } from './DepositDetailsFields'
import { SavingsAccountDetailsFields } from './SavingsAccountDetailsFields'

const DETAILS_FIELDS = {
  DEPOSIT: DepositDetailsFields,
  SAVINGS_ACCOUNT: SavingsAccountDetailsFields,
} satisfies Record<InvestmentType, unknown>

export const Step2Form = withForm({
  ...createInvestmentFormOptions,
  props: {
    step: 1,
    setStep: (() => {}) as (step: number) => void,
  },
  render: function Render({ form, step, setStep }) {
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
              <DialogTitle>Add {INVESTMENT_TYPE_LABELS[type]}</DialogTitle>
            </DialogHeader>
            <FieldGroup>
              <DetailsFields form={form} />
            </FieldGroup>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(step - 1)}
              >
                Back
              </Button>
              <form.AppForm>
                <form.SubmitButton label="Submit" />
              </form.AppForm>
            </DialogFooter>
          </form>
        )}
      </form.FormGroup>
    )
  },
})
