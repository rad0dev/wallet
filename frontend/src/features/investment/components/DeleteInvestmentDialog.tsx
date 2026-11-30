import type { Investment } from '@wallet/contracts/investment'

import { useNavigate } from '@tanstack/react-router'

import { deleteInvestment } from '@/features/investment/lib/api'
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

export function DeleteInvestmentDialog({
  investment,
  open,
  openChange,
}: {
  investment: Investment
  open: boolean
  openChange: (open: boolean) => void
}) {
  const navigate = useNavigate()

  async function handleDeleteInvestmentSubmit() {
    try {
      await deleteInvestment(investment.id, investment.wallet.id)
      openChange(false)
      navigate({
        to: '/wallet/$walletId',
        params: { walletId: investment.wallet.id },
      })
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <Dialog open={open} onOpenChange={openChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Investment</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete investment?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button variant="destructive" onClick={handleDeleteInvestmentSubmit}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
