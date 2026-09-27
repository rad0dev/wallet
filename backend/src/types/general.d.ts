import { Investment } from '@prisma/client'

export type InvestmentWrite = Omit<Investment, 'id' | 'createdAt' | 'updatedAt'>
