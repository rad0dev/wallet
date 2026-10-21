import { withForm } from '@/hooks/form'
import { FieldGroup } from '@/shared/components/ui/field'
import {
  InputGroupAddon,
  InputGroupText,
} from '@/shared/components/ui/input-group'

import { createInvestmentFormOptions } from '../../forms/create-investment-form.options'

export const SavingsAccountDetailsFields = withForm({
  ...createInvestmentFormOptions,
  render: function Render({ form }) {
    return (
      <>
        <FieldGroup className="grid grid-cols-2">
          <form.AppField name="details.SAVINGS_ACCOUNT.amount">
            {(field) => (
              <field.InputField label="Amount">
                <InputGroupAddon align="inline-end">
                  <InputGroupText>zł</InputGroupText>
                </InputGroupAddon>
              </field.InputField>
            )}
          </form.AppField>
          <form.AppField name="details.SAVINGS_ACCOUNT.annualInterestRate">
            {(field) => (
              <field.InputField label="Annual Interest Rate">
                <InputGroupAddon align="inline-end">
                  <InputGroupText>%</InputGroupText>
                </InputGroupAddon>
              </field.InputField>
            )}
          </form.AppField>
        </FieldGroup>
        <form.AppField name="details.SAVINGS_ACCOUNT.startDate">
          {(field) => <field.InputField type="date" label="Start Date" />}
        </form.AppField>
      </>
    )
  },
})
