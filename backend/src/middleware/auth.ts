import jwt from 'jsonwebtoken'
import type { Request, Response, NextFunction } from 'express'
import { env } from '../lib/env'

export function isAuthenticated(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { authorization } = req.headers

  if (!authorization) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  try {
    const token = authorization.split(' ')[1]
    const payload = jwt.verify(token, env.JWT_SECRET)

    res.locals.payload = payload
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  return next()
}
