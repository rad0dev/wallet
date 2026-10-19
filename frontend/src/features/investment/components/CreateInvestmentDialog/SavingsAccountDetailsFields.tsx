import { withForm } from '@/hooks/form'

import { createInvestmentFormOptions } from '../../forms/create-investment-form.options'

export const SavingsAccountDetailsFields = withForm({
  ...createInvestmentFormOptions,
  render: function Render({ form }) {
    return (
      <>
        <form.AppField name="details.SAVINGS_ACCOUNT.amount">
          {(field) => <field.InputField label="Amount" />}
        </form.AppField>
        <form.AppField name="details.SAVINGS_ACCOUNT.annualInterestRate">
          {(field) => <field.InputField label="Annual Interest Rate" />}
        </form.AppField>
        <form.AppField name="details.SAVINGS_ACCOUNT.startDate">
          {(field) => <field.InputField type="date" label="Start Date" />}
        </form.AppField>
      </>
    )
  },
})
