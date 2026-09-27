import { Prisma } from '../generated/prisma/client'
import { Router } from 'express'
import { isAuthenticated } from '../middleware/auth'
import {
  findInvestmentById,
  createInvestment,
  deleteInvestment,
} from '../services/investment'

export const router = Router()

router.get('/:id', isAuthenticated, async (req, res) => {
  try {
    const id = req.params.id
    const userId = res.locals.userId
    const investment = await findInvestmentById(userId, `${id}`)

    return res.status(200).json(investment)
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/', isAuthenticated, async (req, res) => {
  try {
    const userId = res.locals.userId
    const { name, walletId, type } = req.body

    if (!name) {
      return res
        .status(400)
        .json({ error: "Investment name hasn't been provided" })
    }

    const investment = await createInvestment(userId, { name, walletId, type })

    return res.status(201).json({
      data: investment,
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
      return res
        .status(400)
        .json({ error: "Investment id hasn't been provided" })
    }

    const result = await deleteInvestment(userId, `${id}`)

    return res.status(200).json({
      data: result,
    })
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === 'P2025'
    ) {
      return res.status(404).json({ error: 'Investment not found' })
    }

    return res.status(500).json({ error: 'Internal server error' })
  }
})
