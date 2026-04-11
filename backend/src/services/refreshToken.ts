import { prisma } from '../lib/prisma'
import { hashToken } from '../utils/hash'

export function addRefreshTokenToWhitelist({
  refreshToken,
  userId,
}: {
  refreshToken: string
  userId: string
}) {
  return prisma.refreshToken.create({
    data: {
      token: hashToken(refreshToken),
      userId,
      expireAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days
    },
  })
}

export function findRefreshToken(token: string) {
  return prisma.refreshToken.findUnique({
    where: {
      token: hashToken(token),
    },
  })
}

export function deleteRefreshTokenById(id: string) {
  return prisma.refreshToken.delete({
    where: {
      id,
    },
  })
}
