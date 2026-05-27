import { Router } from 'express'
import { isAuthenticated } from '../middleware/auth'
import { createWallet, findWalletsByUserId } from '../services/wallet'

export const router = Router()

router.get('/', isAuthenticated, async (_req, res) => {
  try {
    const userId = res.locals.userId
    const wallets = await findWalletsByUserId(userId)

    return res.status(201).json(wallets)
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/', isAuthenticated, async (req, res) => {
  try {
    const userId = res.locals.userId
    const { name } = req.body

    const wallet = await createWallet(userId, name)

    return res.status(201).json({
      data: wallet,
    })
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' })
  }
})
