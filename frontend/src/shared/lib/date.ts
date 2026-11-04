import { CalendarDateCodec } from '@wallet/contracts/codecs'
import { format } from 'date-fns'

export function today() {
  return CalendarDateCodec.decode(format(new Date(), 'yyyy-MM-dd'))
}
