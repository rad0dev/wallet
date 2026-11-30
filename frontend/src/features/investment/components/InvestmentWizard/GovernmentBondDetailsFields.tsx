import { GOVERNMENT_BOND_FLOATING_RATE_TYPES } from '@wallet/contracts/investment'

import { GOVERNMENT_BOND_KIND_OPTIONS } from '@/features/investment/constants/investment.constants'
import { investmentWizardFormOptions } from '@/features/investment/forms/investment-wizard.form'
import { withForm } from '@/hooks/form'
import { Button } from '@/shared/components/ui/button'
import {
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from '@/shared/components/ui/field'
import {
  InputGroupAddon,
  InputGroupText,
} from '@/shared/components/ui/input-group'

export const GovernmentBondDetailsFields = withForm({
  ...investmentWizardFormOptions,
  render: function Render({ form }) {
    return (
      <>
        <form.AppField
          name="details.GOVERNMENT_BOND.kind"
          listeners={{
            onChange: ({ value }) => {
              if (!GOVERNMENT_BOND_FLOATING_RATE_TYPES.includes(value)) {
                form.setFieldValue(
                  'details.GOVERNMENT_BOND.annualInterestRates',
                  (annualInterestRates) => annualInterestRates.slice(0, 1)
                )
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              options={GOVERNMENT_BOND_KIND_OPTIONS}
              label="Kind"
            />
          )}
        </form.AppField>
        <FieldGroup className="grid grid-cols-2">
          <form.AppField name="details.GOVERNMENT_BOND.quantity">
            {(field) => (
              <field.InputField type="number" label="Quantity">
                <InputGroupAddon align="inline-end">
                  <InputGroupText>× 100 zł</InputGroupText>
                </InputGroupAddon>
              </field.InputField>
            )}
          </form.AppField>
          <form.AppField name="details.GOVERNMENT_BOND.startDate">
            {(field) => <field.DateField label="Purchase Date" />}
          </form.AppField>
        </FieldGroup>
        <FieldSeparator />
        <form.Subscribe
          selector={(state) => state.values.details.GOVERNMENT_BOND.kind}
          children={(kind) =>
            GOVERNMENT_BOND_FLOATING_RATE_TYPES.includes(kind) ? (
              <FieldSet>
                <FieldLegend>Annual Interest Rates</FieldLegend>
                <form.AppField
                  name="details.GOVERNMENT_BOND.annualInterestRates"
                  mode="array"
                >
                  {(field) => (
                    <FieldGroup>
                      {field.state.value.map((_, i) => (
                        <FieldGroup
                          key={i}
                          className="grid grid-cols-[1fr_80px]"
                        >
                          <form.AppField
                            name={`details.GOVERNMENT_BOND.annualInterestRates[${i}]`}
                          >
                            {(subField) => (
                              <subField.InputField label={`Year ${i + 1}`}>
                                <InputGroupAddon align="inline-end">
                                  <InputGroupText>%</InputGroupText>
                                </InputGroupAddon>
                              </subField.InputField>
                            )}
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
                      ))}
                      <div>
                        <Button
                          variant="link"
                          onClick={(e) => {
                            e.preventDefault()
                            field.pushValue('')
                          }}
                        >
                          Add Rate
                        </Button>
                      </div>
                    </FieldGroup>
                  )}
                </form.AppField>
              </FieldSet>
            ) : (
              <FieldSet>
                <FieldLegend>Annual Interest Rate</FieldLegend>
                <form.AppField
                  name="details.GOVERNMENT_BOND.annualInterestRates"
                  mode="array"
                >
                  {(field) => (
                    <FieldGroup>
                      {field.state.value.map((_, i) => (
                        <FieldGroup key={i} className="grid grid-cols-[1fr]">
                          <form.AppField
                            name={`details.GOVERNMENT_BOND.annualInterestRates[${i}]`}
                          >
                            {(subField) => {
                              return (
                                <subField.InputField>
                                  <InputGroupAddon align="inline-end">
                                    <InputGroupText>%</InputGroupText>
                                  </InputGroupAddon>
                                </subField.InputField>
                              )
                            }}
                          </form.AppField>
                        </FieldGroup>
                      ))}
                    </FieldGroup>
                  )}
                </form.AppField>
              </FieldSet>
            )
          }
        ></form.Subscribe>
      </>
    )
  },
})
