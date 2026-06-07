import { Prisma } from '../generated/prisma/client'
import { Router } from 'express'
import { isAuthenticated } from '../middleware/auth'
import {
  createWallet,
  deleteWallet,
  findWalletsByUserId,
} from '../services/wallet'

export const router = Router()

router.get('/', isAuthenticated, async (_req, res) => {
  try {
    const userId = res.locals.userId
    const wallets = await findWalletsByUserId(userId)

    return res.status(200).json(wallets)
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/', isAuthenticated, async (req, res) => {
  try {
    const userId = res.locals.userId
    const { name } = req.body

    if (!name) {
      return res.status(400).json({ error: "Wallet name hasn't been provided" })
    }

    const wallet = await createWallet(userId, name)

    return res.status(201).json({
      data: wallet,
    })
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.delete('/:id', isAuthenticated, async (_req, res) => {
  try {
    const userId = res.locals.userId
    // const id = req.params.id
    const id = '300'

    if (!id) {
      return res.status(400).json({ error: "Wallet id hasn't been provided" })
    }

    const result = await deleteWallet(userId, `${id}`)

    return res.status(200).json({
      data: result,
    })
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === 'P2025'
    ) {
      return res.status(404).json({ error: 'Wallet not found' })
    }

    return res.status(500).json({ error: 'Internal server error' })
  }
})
