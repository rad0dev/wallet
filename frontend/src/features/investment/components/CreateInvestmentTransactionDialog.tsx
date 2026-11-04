import type { Investment } from '@wallet/contracts/investment'
import type { Wallet } from '@wallet/contracts/wallet'

import { revalidateLogic } from '@tanstack/react-form'
import { useRouter } from '@tanstack/react-router'
import { useState } from 'react'

import { SAVINGS_ACCOUNT_TRANSACTION_TYPE_LABELS } from '@/features/investment/constants/investment.constants'
import {
  investmentTransactionDefaultValues,
  InvestmentTransactionFormSchema,
  type InvestmentTransactionFormValues,
} from '@/features/investment/forms/create-investment-transaction.form'
import { createInvestmentTransaction } from '@/features/investment/lib/api'
import { useAppForm } from '@/hooks/form.tsx'
import { Button } from '@/shared/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
import { FieldGroup } from '@/shared/components/ui/field'
import {
  InputGroupAddon,
  InputGroupText,
} from '@/shared/components/ui/input-group'
import { getApiErrorMessage } from '@/shared/lib/axios'
import { today } from '@/shared/lib/date'

export function CreateInvestmentTransactionDialog({
  open,
  openChange,
  type,
  investmentId,
  walletId,
}: {
  open: boolean
  openChange: (open: boolean) => void
  type: InvestmentTransactionFormValues['type']
  investmentId: Investment['id']
  walletId: Wallet['id']
}) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const form = useAppForm({
    defaultValues: { ...investmentTransactionDefaultValues, type },
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: InvestmentTransactionFormSchema,
    },
    onSubmit: async ({ value }) => {
      setError(null)

      try {
        await createInvestmentTransaction(
          InvestmentTransactionFormSchema.parse(value),
          investmentId,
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
      setError(null)
    }
    openChange(open)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="contents"
        >
          <DialogHeader>
            <DialogTitle>
              {SAVINGS_ACCOUNT_TRANSACTION_TYPE_LABELS[type]}
            </DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <form.AppField name="amount">
              {(field) => (
                <field.InputField label="Amount">
                  <InputGroupAddon align="inline-end">
                    <InputGroupText>zł</InputGroupText>
                  </InputGroupAddon>
                </field.InputField>
              )}
            </form.AppField>
            <form.AppField name="date">
              {(field) => <field.DateField label="Date" />}
            </form.AppField>
          </FieldGroup>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <form.AppForm>
              <form.SubmitButton label="Create" />
            </form.AppForm>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
