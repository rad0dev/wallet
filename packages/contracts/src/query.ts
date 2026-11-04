import { z } from 'zod'
import { CalendarDateCodec } from './codecs'

export const AsOfQuerySchema = z.object({
  asOf: CalendarDateCodec,
})
export type AsOfQueryDto = z.input<typeof AsOfQuerySchema>
export type AsOfQuery = z.output<typeof AsOfQuerySchema>
