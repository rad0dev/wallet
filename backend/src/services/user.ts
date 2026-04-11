import bcrypt from 'bcrypt'
import { prisma } from '../lib/prisma'

export function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
  })
}

export async function createUserByEmailAndPassword(user: {
  email: string
  password: string
  name: string
}) {
  const hashedPassword = await bcrypt.hash(user.password, 12)
  return prisma.user.create({
    data: {
      ...user,
      password: hashedPassword,
    },
  })
}

export function findUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
  })
}

export async function validatePassword(plain: string, hashed: string) {
  return bcrypt.compare(plain, hashed)
}
