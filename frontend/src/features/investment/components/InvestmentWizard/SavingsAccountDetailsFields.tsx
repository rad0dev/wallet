import { useState } from 'react'

import { SAVINGS_ACCOUNT_CAPITALIZATION_OPTIONS } from '@/features/investment/constants/investment.constants'
import { investmentWizardFormOptions } from '@/features/investment/forms/investment-wizard.form'
import { withForm } from '@/hooks/form'
import { Button } from '@/shared/components/ui/button'
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from '@/shared/components/ui/field'
import {
  InputGroupAddon,
  InputGroupText,
} from '@/shared/components/ui/input-group'
import { Switch } from '@/shared/components/ui/switch'

export const SavingsAccountDetailsFields = withForm({
  ...investmentWizardFormOptions,
  render: function Render({ form }) {
    const [advancedSettings, setAdvancedSettings] = useState(() => {
      const details = form.state.values.details.SAVINGS_ACCOUNT

      return (
        details.rates.length > 1 ||
        details.capitalization !== 'MONTHLY' ||
        details.capitalizationDay != null
      )
    })
    return (
      <>
        <Field orientation="horizontal" className="max-w-sm">
          <FieldContent>
            <FieldLabel htmlFor="switch-focus-mode">
              Advanced Settings
            </FieldLabel>
          </FieldContent>
          <Switch
            checked={advancedSettings}
            onCheckedChange={(checked) => {
              setAdvancedSettings(checked)
            }}
          />
        </Field>
        <form.AppField name="details.SAVINGS_ACCOUNT.startDate">
          {(field) => (
            <field.DateField
              label="Start Date"
              onValueChange={(value) =>
                form.setFieldValue(
                  'details.SAVINGS_ACCOUNT.rates[0].validFrom',
                  value
                )
              }
            />
          )}
        </form.AppField>
        {advancedSettings || (
          <form.AppField name="details.SAVINGS_ACCOUNT.rates[0].annualInterestRate">
            {(field) => (
              <field.InputField label="Annual Interest Rate">
                <InputGroupAddon align="inline-end">
                  <InputGroupText>%</InputGroupText>
                </InputGroupAddon>
              </field.InputField>
            )}
          </form.AppField>
        )}
        {advancedSettings && (
          <>
            <form.AppField name="details.SAVINGS_ACCOUNT.capitalization">
              {(field) => (
                <field.SelectField
                  options={SAVINGS_ACCOUNT_CAPITALIZATION_OPTIONS}
                  label="Capitalization"
                />
              )}
            </form.AppField>
            <form.Subscribe
              selector={(state) =>
                state.values.details.SAVINGS_ACCOUNT.capitalization
              }
              children={(capitalization) =>
                capitalization === 'MONTHLY' && (
                  <form.AppField name="details.SAVINGS_ACCOUNT.capitalizationDay">
                    {(field) => (
                      <field.InputField
                        type="number"
                        label="Capitalization Day"
                      />
                    )}
                  </form.AppField>
                )
              }
            ></form.Subscribe>
            <FieldSeparator />
            <FieldSet>
              <FieldLegend>Rates</FieldLegend>
              <form.AppField name="details.SAVINGS_ACCOUNT.rates" mode="array">
                {(field) => (
                  <FieldGroup>
                    {field.state.value.map((_, i) => {
                      return (
                        <FieldGroup
                          key={i}
                          className="grid grid-cols-[1fr_1fr_80px]"
                        >
                          <form.AppField
                            key={i}
                            name={`details.SAVINGS_ACCOUNT.rates[${i}].annualInterestRate`}
                          >
                            {(subField) => (
                              <subField.InputField label="Annual Interest Rate">
                                <InputGroupAddon align="inline-end">
                                  <InputGroupText>%</InputGroupText>
                                </InputGroupAddon>
                              </subField.InputField>
                            )}
                          </form.AppField>
                          <form.AppField
                            name={`details.SAVINGS_ACCOUNT.rates[${i}].validFrom`}
                          >
                            {(subField) =>
                              i === 0 ? (
                                <subField.InputField
                                  label="Valid From"
                                  readOnly
                                  disabled
                                />
                              ) : (
                                <subField.DateField label="Valid From" />
                              )
                            }
                          </form.AppField>
                          <div className="flex justify-end items-center">
                            {i > 0 && (
                              <Button
                                variant="link"
                                onClick={(e) => {
                                  e.preventDefault()
                                  field.removeValue(i)
                                }}
                              >
                                Remove
                              </Button>
                            )}
                          </div>
                        </FieldGroup>
                      )
                    })}
                    <div>
                      <Button
                        variant="link"
                        onClick={(e) => {
                          e.preventDefault()
                          field.pushValue({
                            validFrom: '',
                            annualInterestRate: '',
                          })
                        }}
                      >
                        Add Rate
                      </Button>
                    </div>
                  </FieldGroup>
                )}
              </form.AppField>
            </FieldSet>
          </>
        )}
      </>
    )
  },
})
