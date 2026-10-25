import type { z } from 'zod'

import { formOptions } from '@tanstack/react-form'
import { CreateWalletSchema } from '@wallet/contracts/wallet'

export const CreateWalletFormSchema = CreateWalletSchema
export type CreateWalletFormValues = z.input<typeof CreateWalletFormSchema>

const defaultValues: CreateWalletFormValues = { name: '' }

export const createWalletFormOptions = formOptions({ defaultValues })
