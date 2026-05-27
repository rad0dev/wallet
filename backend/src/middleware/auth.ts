import type { Request, Response, NextFunction } from 'express'
import { verifyAccessToken } from '../utils/jwt'

export function isAuthenticated(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) return res.status(401).json({ error: 'Unauthorized' })
    const decoded = verifyAccessToken(token)

    res.locals.userId = decoded.userId
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  return next()
}
