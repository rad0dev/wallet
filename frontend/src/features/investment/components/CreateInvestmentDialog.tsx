import type { Wallet } from '@wallet/contracts/wallet'

import { revalidateLogic } from '@tanstack/react-form'
import { useRouter } from '@tanstack/react-router'
import { useState } from 'react'

import { Step1Form } from '@/features/investment/components/InvestmentWizard/Step1Form'
import { Step2Form } from '@/features/investment/components/InvestmentWizard/Step2Form'
import {
  investmentWizardFormOptions,
  InvestmentWizardFormSchema,
} from '@/features/investment/forms/investment-wizard.form'
import { createInvestment } from '@/features/investment/lib/api'
import { useAppForm } from '@/hooks/form.tsx'
import { Dialog, DialogContent } from '@/shared/components/ui/dialog'
import { getApiErrorMessage } from '@/shared/lib/axios'
import { today } from '@/shared/lib/date'

export function CreateInvestmentDialog({
  open,
  openChange,
  walletId,
}: {
  open: boolean
  openChange: (open: boolean) => void
  walletId: Wallet['id']
}) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [error, setError] = useState<string | null>(null)
  const form = useAppForm({
    ...investmentWizardFormOptions,
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: InvestmentWizardFormSchema,
    },
    onSubmit: async ({ value }) => {
      setError(null)

      try {
        await createInvestment(
          InvestmentWizardFormSchema.parse(value),
          walletId,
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
        <>
          {step === 1 && (
            <Step1Form
              form={form}
              step={step}
              setStep={setStep}
              mode="create"
            />
          )}
          {step === 2 && (
            <Step2Form
              form={form}
              step={step}
              setStep={setStep}
              mode="create"
              error={error}
            />
          )}
        </>
      </DialogContent>
    </Dialog>
  )
}
