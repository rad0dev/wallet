import { Router } from 'express'
import { Prisma } from '../generated/prisma/client'
import { generateTokens } from '../utils/jwt'
import {
  addRefreshTokenToWhitelist,
  findRefreshToken,
  deleteRefreshTokenById,
} from '../services/refreshToken'
import {
  findUserByEmail,
  createUserByEmailAndPassword,
  findUserById,
  validatePassword,
} from '../services/user'

export const router = Router()

const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'strict' as const,
  secure: process.env.NODE_ENV === 'production',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
}

router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body

    if (!email || !password || !name) {
      return res
        .status(400)
        .json({ error: "Register fields haven't been provided" })
    }

    const user = await createUserByEmailAndPassword({ email, password, name })
    const { accessToken, refreshToken } = generateTokens(user.id)

    await addRefreshTokenToWhitelist({ refreshToken, userId: user.id })

    res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTIONS)
    return res.status(201).json({
      accessToken,
      user: { id: user.id, email: user.email, name: user.name },
    })
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      return res.status(400).json({ error: 'Email already in use.' })
    }
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "Login fields haven't been provided" })
    }

    const user = await findUserByEmail(email)

    if (!user) {
      return res.status(401).json({ error: 'Invalid login credentials.' })
    }

    const validPassword = await validatePassword(password, user.password)
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid login credentials.' })
    }

    const { accessToken, refreshToken } = generateTokens(user.id)

    await addRefreshTokenToWhitelist({ refreshToken, userId: user.id })

    res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTIONS)
    return res.json({
      accessToken,
      user: { id: user.id, email: user.email, name: user.name },
    })
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/refreshToken', async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken as string | undefined

    if (!refreshToken) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    const savedRefreshToken = await findRefreshToken(refreshToken)

    if (
      !savedRefreshToken ||
      Date.now() >= savedRefreshToken.expireAt.getTime()
    ) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    const user = await findUserById(savedRefreshToken.userId)
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    await deleteRefreshTokenById(savedRefreshToken.id)
    const { accessToken, refreshToken: newRefreshToken } = generateTokens(
      user.id
    )
    await addRefreshTokenToWhitelist({
      refreshToken: newRefreshToken,
      userId: user.id,
    })

    res.cookie('refreshToken', newRefreshToken, REFRESH_COOKIE_OPTIONS)
    return res.json({
      accessToken,
      user: { id: user.id, email: user.email, name: user.name },
    })
  } catch (err) {
    console.log(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/logout', async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken

    if (refreshToken) {
      const savedRefreshToken = await findRefreshToken(refreshToken)

      if (savedRefreshToken) {
        await deleteRefreshTokenById(savedRefreshToken.id)
      }
    }

    res.clearCookie('refreshToken', REFRESH_COOKIE_OPTIONS)

    return res.status(200).json({ message: 'Logged out' })
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' })
  }
})
