import jwt from 'jsonwebtoken'
import { randomBytes } from 'node:crypto'
import { env } from '../lib/env'

export interface AccessTokenPayload extends jwt.JwtPayload {
  userId: string
}

export function generateAccessToken(userId: string) {
  return jwt.sign({ userId }, env.JWT_SECRET, {
    expiresIn: '5m',
  })
}

export function generateRefreshToken() {
  return randomBytes(16).toString('base64url')
}

export function generateTokens(userId: string) {
  const accessToken = generateAccessToken(userId)
  const refreshToken = generateRefreshToken()
  return { accessToken, refreshToken }
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET)
  if (typeof decoded === 'string' || typeof decoded.userId !== 'string') {
    throw new Error('Invalid access token payload')
  }
  return decoded as AccessTokenPayload
}
