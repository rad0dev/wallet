import 'dotenv/config'
import { env } from './lib/env'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { router as authRouter } from './routes/auth'
import { router as walletRouter } from './routes/wallet'
import {
  router as investmentRouter,
  walletInvestmentsRouter,
} from './routes/investment'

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
app.use('/wallets/:walletId/investments', walletInvestmentsRouter)
app.use('/investments', investmentRouter)

app.listen(env.PORT, () => {
  console.log(`Server listening on port ${env.PORT}`)
})
