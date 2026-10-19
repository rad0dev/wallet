import { InvestmentType, Prisma } from '../generated/prisma/client'
import { Router } from 'express'
import { isAuthenticated } from '../middleware/auth'
import {
  createWallet,
  deleteWallet,
  findWalletsByUserId,
  findWalletById,
} from '../services/wallet'
import {
  createInvestment,
  findInvestmentsByWalletId,
} from '../services/investment'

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

router.get('/:id', isAuthenticated, async (req, res) => {
  try {
    const id = req.params.id
    const userId = res.locals.userId
    const wallet = await findWalletById(userId, `${id}`)

    return res.status(200).json(wallet)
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

router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const userId = res.locals.userId
    const id = req.params.id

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

router.get('/:id/investments', isAuthenticated, async (req, res) => {
  try {
    const walletId = req.params.id
    const userId = res.locals.userId
    const investments = await findInvestmentsByWalletId(userId, `${walletId}`)

    return res.status(200).json(investments)
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/:id/investments', isAuthenticated, async (req, res) => {
  try {
    const walletId = req.params.id
    const userId = res.locals.userId
    const { name, type, details } = req.body

    if (!name) {
      return res
        .status(400)
        .json({ error: "Investment name hasn't been provided" })
    }

    if (!Object.values(InvestmentType).includes(type) || !details) {
      return res
        .status(400)
        .json({ error: "Investment type or details haven't been provided" })
    }

    const investment = await createInvestment(userId, {
      name,
      walletId: `${walletId}`,
      type,
      details,
    })

    return res.status(201).json({
      data: investment,
    })
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' })
  }
})
