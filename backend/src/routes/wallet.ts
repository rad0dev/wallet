import { Router } from 'express'
import {
  CreateWalletSchema,
  WalletSchema,
  WalletWithInvestmentsSchema,
  WalletWithSummarySchema,
  WalletsSummarySchema,
} from '@wallet/contracts/wallet'
import { requireAsOf } from '../middleware/asOf'
import { isAuthenticated } from '../middleware/auth'
import { createWallet, deleteWallet } from '../repositories/wallet'
import { getWallets, getWalletById } from '../services/wallet'

export const router = Router()

router.get('/', isAuthenticated, requireAsOf, async (_req, res) => {
  try {
    const userId = res.locals.userId
    const asOf = res.locals.asOf
    const { wallets, summary } = await getWallets(asOf, userId)

    return res.status(200).json({
      wallets: wallets.map((wallet) => WalletWithSummarySchema.encode(wallet)),
      summary: WalletsSummarySchema.encode(summary),
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.get('/:id', isAuthenticated, requireAsOf, async (req, res) => {
  try {
    const id = req.params.id
    const userId = res.locals.userId
    const asOf = res.locals.asOf
    const wallet = await getWalletById(`${id}`, asOf, userId)

    if (!wallet) {
      return res.status(404).json({ error: 'Wallet not found' })
    }

    return res.status(200).json(WalletWithInvestmentsSchema.encode(wallet))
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
