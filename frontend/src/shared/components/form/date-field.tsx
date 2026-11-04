import { useSelector } from '@tanstack/react-form'
import { format, parse } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { useState } from 'react'

import { useFieldContext } from '@/hooks/form-context.tsx'
import { Calendar } from '@/shared/components/ui/calendar'
import { Field, FieldError, FieldLabel } from '@/shared/components/ui/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/shared/components/ui/input-group'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/shared/components/ui/popover'

function formatDate(date: Date | undefined) {
  if (!date) {
    return ''
  }
  return format(date, 'yyyy-MM-dd')
}

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false
  }
  return !isNaN(date.getTime())
}

export function DateField({
  label,
  onValueChange,
}: {
  label: string
  onValueChange?: (value: string) => void
}) {
  const field = useFieldContext<string>()
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date | undefined>(() => {
    const date = parse(field.state.value, 'yyyy-MM-dd', new Date())
    return isValidDate(date) ? date : undefined
  })
  const [month, setMonth] = useState<Date | undefined>(date)
  const errors = useSelector(field.store, (state) => state.meta.errors)

  return (
    <Field>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id={field.name}
          value={field.state.value}
          onChange={(e) => {
            const date = parse(e.target.value, 'yyyy-MM-dd', new Date())
            field.handleChange(e.target.value)
            if (isValidDate(date)) {
              setDate(date)
              setMonth(date)
            }
            if (onValueChange) {
              onValueChange(e.target.value)
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setOpen(true)
            }
          }}
          aria-invalid={errors && errors.length > 0 ? true : undefined}
        />
        <InputGroupAddon align="inline-end">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <InputGroupButton
                id="date-picker"
                variant="ghost"
                size="icon-xs"
                aria-label="Select date"
              >
                <CalendarIcon />
                <span className="sr-only">Select date</span>
              </InputGroupButton>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="end"
              alignOffset={-8}
              sideOffset={10}
            >
              <Calendar
                mode="single"
                selected={date}
                month={month}
                onMonthChange={setMonth}
                onSelect={(date) => {
                  setDate(date)
                  const formattedDate = formatDate(date)
                  field.handleChange(formattedDate)
                  setOpen(false)
                  if (onValueChange) {
                    onValueChange(formattedDate)
                  }
                }}
              />
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
      <FieldError errors={errors} />
    </Field>
  )
}
