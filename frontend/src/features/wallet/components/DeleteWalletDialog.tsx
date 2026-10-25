import type { Wallet } from '@wallet/contracts/wallet'

import { useRouter } from '@tanstack/react-router'

import { deleteWallet } from '@/features/wallet/lib/api'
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

export function DeleteWalletDialog({
  wallet,
  open,
  openChange,
}: {
  wallet: Wallet | null
  open: boolean
  openChange: (open: boolean) => void
}) {
  const router = useRouter()

  async function handleDeleteWalletSubmit() {
    if (!wallet) {
      console.log('An error occured')
      return
    }

    try {
      await deleteWallet(wallet.id)
      openChange(false)
      router.invalidate()
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <Dialog open={open} onOpenChange={openChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Wallet</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete wallet?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button variant="destructive" onClick={handleDeleteWalletSubmit}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
