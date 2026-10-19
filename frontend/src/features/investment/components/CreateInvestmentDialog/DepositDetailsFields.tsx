import { withForm } from '@/hooks/form'

import { createInvestmentFormOptions } from '../../forms/create-investment-form.options'
import { DEPOSIT_PERIOD_TYPE_OPTIONS } from '../constants/investment.constants'

export const DepositDetailsFields = withForm({
  ...createInvestmentFormOptions,
  render: function Render({ form }) {
    return (
      <>
        <form.AppField name="details.DEPOSIT.amount">
          {(field) => <field.InputField label="Amount" />}
        </form.AppField>
        <form.AppField name="details.DEPOSIT.annualInterestRate">
          {(field) => <field.InputField label="Annual Interest Rate" />}
        </form.AppField>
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
        <form.AppField name="details.DEPOSIT.startDate">
          {(field) => <field.InputField type="date" label="Start Date" />}
        </form.AppField>
      </>
    )
  },
})
