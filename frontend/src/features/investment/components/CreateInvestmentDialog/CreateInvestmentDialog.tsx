import type { Wallet } from '@wallet/contracts/wallet'

import { revalidateLogic } from '@tanstack/react-form'
import { useRouter } from '@tanstack/react-router'
import { useState } from 'react'

import {
  createInvestmentFormOptions,
  CreateInvestmentFormSchema,
} from '@/features/investment/forms/create-investment.form'
import { createInvestment } from '@/features/investment/lib/api'
import { useAppForm } from '@/hooks/form.tsx'
import { Dialog, DialogContent } from '@/shared/components/ui/dialog'

import { Step1Form } from './Step1Form'
import { Step2Form } from './Step2Form'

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
  const form = useAppForm({
    ...createInvestmentFormOptions,
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: CreateInvestmentFormSchema,
    },
    onSubmit: async ({ value }) => {
      await createInvestment(walletId, CreateInvestmentFormSchema.parse(value))
      handleOpenChange(false)
      await router.invalidate()
    },
  })

  function handleOpenChange(open: boolean) {
    if (!open) {
      form.reset()
      setStep(1)
    }
    openChange(open)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="sm:max-w-md"
        onInteractOutside={(e) => {
          e.preventDefault()
        }}
      >
        <>
          {step === 1 && (
            <Step1Form form={form} step={step} setStep={setStep} />
          )}
          {step === 2 && (
            <Step2Form form={form} step={step} setStep={setStep} />
          )}
        </>
      </DialogContent>
    </Dialog>
  )
}
