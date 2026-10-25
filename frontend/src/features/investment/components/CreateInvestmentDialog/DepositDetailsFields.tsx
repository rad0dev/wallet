import { DEPOSIT_PERIOD_TYPE_OPTIONS } from '@/features/investment/constants/investment.constants'
import { createInvestmentFormOptions } from '@/features/investment/forms/create-investment.form'
import { withForm } from '@/hooks/form'
import { FieldGroup } from '@/shared/components/ui/field'
import {
  InputGroupAddon,
  InputGroupText,
} from '@/shared/components/ui/input-group'

export const DepositDetailsFields = withForm({
  ...createInvestmentFormOptions,
  render: function Render({ form }) {
    return (
      <>
        <FieldGroup className="grid grid-cols-2">
          <form.AppField name="details.DEPOSIT.amount">
            {(field) => (
              <field.InputField label="Amount">
                <InputGroupAddon align="inline-end">
                  <InputGroupText>zł</InputGroupText>
                </InputGroupAddon>
              </field.InputField>
            )}
          </form.AppField>
          <form.AppField name="details.DEPOSIT.annualInterestRate">
            {(field) => (
              <field.InputField label="Annual Interest Rate">
                <InputGroupAddon align="inline-end">
                  <InputGroupText>%</InputGroupText>
                </InputGroupAddon>
              </field.InputField>
            )}
          </form.AppField>
        </FieldGroup>
        <FieldGroup className="grid grid-cols-2">
          <form.AppField name="details.DEPOSIT.period">
            {(field) => <field.InputField type="number" label="Period" />}
          </form.AppField>
          <form.AppField name="details.DEPOSIT.periodType">
            {(field) => (
              <field.SelectField
                options={DEPOSIT_PERIOD_TYPE_OPTIONS}
                label="Period Type"
              />
            )}
          </form.AppField>
        </FieldGroup>
        <form.AppField name="details.DEPOSIT.startDate">
          {(field) => <field.DateField label="Start Date" />}
        </form.AppField>
      </>
    )
  },
})
