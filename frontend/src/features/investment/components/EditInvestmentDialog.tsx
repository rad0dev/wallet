import type { InvestmentWizardFormValues } from '@/features/investment/forms/investment-wizard.form'
import type { Investment } from '@wallet/contracts/investment'

import { revalidateLogic } from '@tanstack/react-form'
import { useRouter } from '@tanstack/react-router'
import { InvestmentSchema } from '@wallet/contracts/investment'
import { useState } from 'react'

import { Step1Form } from '@/features/investment/components/InvestmentWizard/Step1Form'
import { Step2Form } from '@/features/investment/components/InvestmentWizard/Step2Form'
import { depositDetailsDefaultValues } from '@/features/investment/forms/deposit-details.form'
import { governmentBondDetailsDefaultValues } from '@/features/investment/forms/government-bond-details.form'
import {
  investmentWizardFormOptions,
  InvestmentWizardFormSchema,
} from '@/features/investment/forms/investment-wizard.form'
import { savingsAccountDetailsDefaultValues } from '@/features/investment/forms/savings-account-details.form'
import { updateInvestment } from '@/features/investment/lib/api'
import { useAppForm } from '@/hooks/form.tsx'
import { Dialog, DialogContent } from '@/shared/components/ui/dialog'
import { getApiErrorMessage } from '@/shared/lib/axios'
import { today } from '@/shared/lib/date'

export function EditInvestmentDialog({
  investment,
  open,
  openChange,
}: {
  investment: Investment
  open: boolean
  openChange: (open: boolean) => void
}) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [error, setError] = useState<string | null>(null)
  const investmentDto = InvestmentSchema.encode(investment)
  const defaultValues: InvestmentWizardFormValues = {
    general: { name: investmentDto.name, type: investmentDto.type },
    details: {
      DEPOSIT:
        investmentDto.type === 'DEPOSIT'
          ? {
              ...investmentDto.details,
              period: String(investmentDto.details.period),
            }
          : depositDetailsDefaultValues,
      SAVINGS_ACCOUNT:
        investmentDto.type === 'SAVINGS_ACCOUNT'
          ? {
              capitalization: investmentDto.details.capitalization,
              capitalizationDay:
                investmentDto.details.capitalizationDay?.toString(),
              startDate: investmentDto.details.startDate,
              rates: investmentDto.details.rates,
            }
          : savingsAccountDetailsDefaultValues,
      GOVERNMENT_BOND:
        investmentDto.type === 'GOVERNMENT_BOND'
          ? {
              ...investmentDto.details,
              quantity: String(investmentDto.details.quantity),
            }
          : governmentBondDetailsDefaultValues,
    },
  }
  const form = useAppForm({
    ...investmentWizardFormOptions,
    defaultValues,
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: InvestmentWizardFormSchema,
    },
    onSubmit: async ({ value }) => {
      setError(null)

      try {
        await updateInvestment(
          InvestmentWizardFormSchema.parse(value),
          investment.id,
          investment.wallet.id,
          today()
        )
        handleOpenChange(false)
        await router.invalidate()
      } catch (err) {
        setError(getApiErrorMessage(err))
      }
    },
  })

  function handleOpenChange(open: boolean) {
    if (!open) {
      form.reset()
      setStep(1)
      setError(null)
    }
    openChange(open)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        {step === 1 && (
          <Step1Form form={form} step={step} setStep={setStep} mode="edit" />
        )}
        {step === 2 && (
          <Step2Form
            form={form}
            step={step}
            setStep={setStep}
            mode="edit"
            error={error}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
