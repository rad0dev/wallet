import jwt from 'jsonwebtoken'
import { randomBytes } from 'node:crypto'
import { env } from '../lib/env'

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
