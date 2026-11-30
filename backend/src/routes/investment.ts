import { Router } from 'express'
import {
  CreateInvestmentSchema,
  InvestmentChartDataSchema,
  InvestmentSchema,
  CreateSavingsAccountTransactionSchema,
  UpdateInvestmentSchema,
} from '@wallet/contracts/investment'
import {
  InsufficientFundsError,
  InvestmentNotFoundError,
  InvestmentTransactionsNotSupportedError,
  InvestmentTypeChangeNotSupportedError,
  NegativeBalanceError,
  WalletNotFoundError,
} from '../domain/errors'
import { isAfter } from 'date-fns'
import { requireAsOf } from '../middleware/asOf'
import { isAuthenticated } from '../middleware/auth'
import { deleteInvestment } from '../repositories/investment'
import {
  createInvestment,
  createInvestmentTransaction,
  getInvestmentChartDataById,
  getInvestmentsByWalletId,
  getInvestmentById,
  updateInvestment,
} from '../services/investment'

export const router = Router()

export const walletInvestmentsRouter = Router({ mergeParams: true })

walletInvestmentsRouter.get(
  '/:id',
  isAuthenticated,
  requireAsOf,
  async (req, res) => {
    try {
      const id = req.params.id
      const walletId = req.params.walletId
      const userId = res.locals.userId
      const asOf = res.locals.asOf
      const investment = await getInvestmentById(
        `${id}`,
        `${walletId}`,
        asOf,
        userId
      )

      if (!investment) {
        return res.status(404).json({ error: 'Investment not found' })
      }

      return res.status(200).json(InvestmentSchema.encode(investment))
    } catch (err) {
      console.error(err)
      return res.status(500).json({ error: 'Internal server error' })
    }
  }
)

walletInvestmentsRouter.put(
  '/:id',
  isAuthenticated,
  requireAsOf,
  async (req, res) => {
    try {
      const id = req.params.id
      const walletId = req.params.walletId
      const userId = res.locals.userId
      const asOf = res.locals.asOf
      const parsed = UpdateInvestmentSchema.safeParse(req.body)

      if (!parsed.success) {
        return res.status(400).json({
          error: 'Invalid investment data',
          issues: parsed.error.issues,
        })
      }

      const investment = await updateInvestment(
        { ...parsed.data, id: `${id}`, walletId: `${walletId}` },
        asOf,
        userId
      )

      return res.status(200).json({
        data: InvestmentSchema.encode(investment),
      })
    } catch (err) {
      if (err instanceof InvestmentNotFoundError) {
        return res.status(404).json({ error: 'Investment not found' })
      }

      if (err instanceof InvestmentTypeChangeNotSupportedError) {
        return res
          .status(409)
          .json({ error: 'Investment type cannot be changed' })
      }

      if (err instanceof NegativeBalanceError) {
        return res.status(409).json({ error: 'Balance would become negative' })
      }

      console.error(err)
      return res.status(500).json({ error: 'Internal server error' })
    }
  }
)

walletInvestmentsRouter.delete('/:id', isAuthenticated, async (req, res) => {
  try {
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

walletInvestmentsRouter.get(
  '/',
  isAuthenticated,
  requireAsOf,
  async (req, res) => {
    try {
      const walletId = req.params.walletId
      const userId = res.locals.userId
      const asOf = res.locals.asOf
      const investments = await getInvestmentsByWalletId(
        `${walletId}`,
        asOf,
        userId
      )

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
  }
)

walletInvestmentsRouter.post(
  '/',
  isAuthenticated,
  requireAsOf,
  async (req, res) => {
    try {
      const walletId = req.params.walletId
      const userId = res.locals.userId
      const asOf = res.locals.asOf
      const parsed = CreateInvestmentSchema.safeParse(req.body)

      if (!parsed.success) {
        return res.status(400).json({
          error: 'Invalid investment data',
          issues: parsed.error.issues,
        })
      }

      const investment = await createInvestment(
        { ...parsed.data, walletId: `${walletId}` },
        asOf,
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
  }
)

walletInvestmentsRouter.post(
  '/:id/transactions',
  isAuthenticated,
  requireAsOf,
  async (req, res) => {
    try {
      const id = req.params.id
      const walletId = req.params.walletId
      const userId = res.locals.userId
      const asOf = res.locals.asOf
      const parsed = CreateSavingsAccountTransactionSchema.safeParse(req.body)

      if (!parsed.success) {
        return res.status(400).json({
          error: 'Invalid transaction data',
          issues: parsed.error.issues,
        })
      }

      if (isAfter(parsed.data.date, asOf)) {
        return res
          .status(400)
          .json({ error: 'Transaction date cannot be after asOf' })
      }

      const investment = await createInvestmentTransaction(
        { ...parsed.data, investmentId: `${id}` },
        `${walletId}`,
        asOf,
        userId
      )

      return res.status(201).json({
        data: InvestmentSchema.encode(investment),
      })
    } catch (err) {
      if (err instanceof InvestmentNotFoundError) {
        return res.status(404).json({ error: 'Investment not found' })
      }

      if (err instanceof InvestmentTransactionsNotSupportedError) {
        return res
          .status(409)
          .json({ error: 'Investment does not support transactions' })
      }

      if (err instanceof InsufficientFundsError) {
        return res.status(409).json({ error: 'Insufficient funds' })
      }

      console.error(err)
      return res.status(500).json({ error: 'Internal server error' })
    }
  }
)

walletInvestmentsRouter.get(
  '/:id/chart',
  isAuthenticated,
  requireAsOf,
  async (req, res) => {
    try {
      const id = req.params.id
      const walletId = req.params.walletId
      const userId = res.locals.userId
      const asOf = res.locals.asOf
      const chartData = await getInvestmentChartDataById(
        `${id}`,
        `${walletId}`,
        asOf,
        userId
      )

      if (!chartData) {
        return res.status(404).json({ error: 'Investment not found' })
      }

      return res.status(200).json(InvestmentChartDataSchema.encode(chartData))
    } catch (err) {
      console.error(err)
      return res.status(500).json({ error: 'Internal server error' })
    }
  }
)
