import { revalidateLogic } from '@tanstack/react-form'
import { useRouter } from '@tanstack/react-router'

import {
  createWalletFormOptions,
  CreateWalletFormSchema,
} from '@/features/wallet/forms/create-wallet.form'
import { createWallet } from '@/features/wallet/lib/api'
import { useAppForm } from '@/hooks/form'
import { Button } from '@/shared/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
import { FieldGroup } from '@/shared/components/ui/field'

export function CreateWalletDialog({
  open,
  openChange,
}: {
  open: boolean
  openChange: (open: boolean) => void
}) {
  const router = useRouter()
  const form = useAppForm({
    ...createWalletFormOptions,
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: CreateWalletFormSchema,
    },
    onSubmit: async ({ value }) => {
      await createWallet(CreateWalletFormSchema.parse(value))
      handleOpenChange(false)
      await router.invalidate()
    },
  })

  function handleOpenChange(open: boolean) {
    if (!open) {
      form.reset()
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
            <DialogTitle>Create Wallet</DialogTitle>
            <DialogDescription>
              Give your wallet a name to help you organize your savings.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <form.AppField name="name">
              {(field) => <field.InputField label="Wallet Name" />}
            </form.AppField>
          </FieldGroup>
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
