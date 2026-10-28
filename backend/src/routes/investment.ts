import { Router } from 'express'
import {
  CreateInvestmentSchema,
  InvestmentSchema,
  CreateSavingsAccountTransactionSchema,
} from '@wallet/contracts/investment'
import { WalletNotFoundError } from '../domain/errors'
import { isAuthenticated } from '../middleware/auth'
import {
  findInvestmentById,
  deleteInvestment,
} from '../repositories/investment'
import {
  createInvestment,
  createInvestmentTransaction,
  getInvestmentsByWalletId,
} from '../services/investment'

export const router = Router()

export const walletInvestmentsRouter = Router({ mergeParams: true })

walletInvestmentsRouter.get('/:id', isAuthenticated, async (req, res) => {
  try {
    const id = req.params.id
    const walletId = req.params.walletId
    const userId = res.locals.userId
    const investment = await findInvestmentById(`${id}`, `${walletId}`, userId)

    if (!investment) {
      return res.status(404).json({ error: 'Investment not found' })
    }

    return res.status(200).json(InvestmentSchema.encode(investment))
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

walletInvestmentsRouter.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    console.log('000')
    const id = req.params.id
    const walletId = req.params.walletId
    const userId = res.locals.userId
    const deleted = await deleteInvestment(`${id}`, `${walletId}`, userId)

    if (!deleted) {
      return res.status(404).json({ error: 'Investment not found' })
    }

    return res.status(204).end()
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

walletInvestmentsRouter.get('/', isAuthenticated, async (req, res) => {
  try {
    const walletId = req.params.walletId
    const userId = res.locals.userId
    const investments = await getInvestmentsByWalletId(`${walletId}`, userId)

    return res
      .status(200)
      .json(
        investments.map((investment) => InvestmentSchema.encode(investment))
      )
  } catch (err) {
    if (err instanceof WalletNotFoundError) {
      return res.status(404).json({ error: 'Wallet not found' })
    }

    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

walletInvestmentsRouter.post('/', isAuthenticated, async (req, res) => {
  try {
    const walletId = req.params.walletId
    const userId = res.locals.userId
    const parsed = CreateInvestmentSchema.safeParse(req.body)

    if (!parsed.success) {
      return res
        .status(400)
        .json({ error: 'Invalid investment data', issues: parsed.error.issues })
    }

    const investment = await createInvestment(
      { ...parsed.data, walletId: `${walletId}` },
      userId
    )

    return res.status(201).json({
      data: InvestmentSchema.encode(investment),
    })
  } catch (err) {
    if (err instanceof WalletNotFoundError) {
      return res.status(404).json({ error: 'Wallet not found' })
    }

    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

walletInvestmentsRouter.post(
  '/:id/transactions',
  isAuthenticated,
  async (req, res) => {
    try {
      console.log(111)
      const id = req.params.id
      const walletId = req.params.walletId
      const userId = res.locals.userId
      const parsed = CreateSavingsAccountTransactionSchema.safeParse(req.body)

      if (!parsed.success) {
        return res.status(400).json({
          error: 'Invalid transaction data',
          issues: parsed.error.issues,
        })
      }

      const investment = await createInvestmentTransaction(
        { ...parsed.data, investmentId: `${id}` },
        `${walletId}`,
        userId
      )

      return res.status(201).json({
        data: InvestmentSchema.encode(investment),
      })
    } catch (err) {
      console.error(err)
      if (err instanceof WalletNotFoundError) {
        return res.status(404).json({ error: 'Wallet not found' })
      }

      return res.status(500).json({ error: 'Internal server error' })
    }
  }
)
