import { Router } from 'express'
import {
  CreateWalletSchema,
  WalletSchema,
  WalletWithSummarySchema,
} from '@wallet/contracts/wallet'
import { isAuthenticated } from '../middleware/auth'
import {
  createWallet,
  deleteWallet,
  findWalletsByUserId,
} from '../repositories/wallet'
import { getWalletById } from '../services/wallet'

export const router = Router()

router.get('/', isAuthenticated, async (_req, res) => {
  try {
    const userId = res.locals.userId
    const wallets = await findWalletsByUserId(userId)

    return res
      .status(200)
      .json(wallets.map((wallet) => WalletSchema.encode(wallet)))
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.get('/:id', isAuthenticated, async (req, res) => {
  try {
    const id = req.params.id
    const userId = res.locals.userId
    const wallet = await getWalletById(`${id}`, userId)

    if (!wallet) {
      return res.status(404).json({ error: 'Wallet not found' })
    }

    return res.status(200).json(WalletWithSummarySchema.encode(wallet))
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/', isAuthenticated, async (req, res) => {
  try {
    const userId = res.locals.userId
    const parsed = CreateWalletSchema.safeParse(req.body)

    if (!parsed.success) {
      return res
        .status(400)
        .json({ error: 'Invalid wallet data', issues: parsed.error.issues })
    }

    const wallet = await createWallet({ ...parsed.data, userId })

    return res.status(201).json({
      data: WalletSchema.encode(wallet),
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const id = req.params.id
    const userId = res.locals.userId
    const deleted = await deleteWallet(`${id}`, userId)

    if (!deleted) {
      return res.status(404).json({ error: 'Wallet not found' })
    }

    return res.status(204).end()
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})
