import 'dotenv/config'
import { env } from './lib/env'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { router as authRouter } from './routes/auth'
import { router as walletRouter } from './routes/wallet'

const app = express()

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  })
)
app.use(express.json())
app.use(cookieParser())

app.use('/auth', authRouter)
app.use('/wallets', walletRouter)

app.listen(env.PORT, () => {
  console.log(`Server listening on port ${env.PORT}`)
})
