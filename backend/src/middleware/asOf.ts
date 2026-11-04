import type { Request, Response, NextFunction } from 'express'
import { AsOfQuerySchema } from '@wallet/contracts/query'
import { addDays, isAfter } from 'date-fns'

export function requireAsOf(req: Request, res: Response, next: NextFunction) {
  const parsed = AsOfQuerySchema.safeParse(req.query)

  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: 'Invalid asOf', issues: parsed.error.issues })
  }

  if (isAfter(parsed.data.asOf, addDays(new Date(), 1))) {
    return res.status(400).json({ error: 'asOf cannot be in the future' })
  }

  res.locals.asOf = parsed.data.asOf

  return next()
}
