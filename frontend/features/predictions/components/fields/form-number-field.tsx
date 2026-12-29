'use client'

import type { UseFormReturn } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { NumberFieldName, PredictionInput } from '@/features/predictions/types/prediction.types'
import { cn } from '@/lib/utils'

interface FormNumberFieldProps {
  form: UseFormReturn<PredictionInput>
  name: NumberFieldName
  label: string
  min: number
  max: number
  step?: number
  unit?: string
  hint?: string
  className?: string
}

export function FormNumberField({
  form,
  name,
  label,
  min,
  max,
  step = 1,
  unit,
  hint,
  className,
}: FormNumberFieldProps) {
  const {
    register,
    formState: { errors },
  } = form
  const error = errors[name]
  const id = `prediction-${name}`
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className={cn('space-y-1.5', className)}>
      <Label htmlFor={id} className="text-[13px] font-medium text-foreground">
        {label}
        <span className="ml-0.5 text-primary-text" aria-hidden>*</span>
        <span className="sr-only"> (obligatoire)</span>
      </Label>
      <div className="relative">
        <Input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            'h-10 rounded-xl border-input bg-card px-3 text-sm shadow-none dark:bg-background/70 focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15',
            unit && 'pr-10',
          )}
          {...register(name, { valueAsNumber: true })}
        />
        {unit && (
          <span
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground"
            aria-hidden
          >
            {unit}
          </span>
        )}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-destructive">
          {error.message}
        </p>
      )}
    </div>
  )
}
