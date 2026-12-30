'use client'

import type { UseFormReturn } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { PredictionInput, TextFieldName } from '@/features/predictions/types/prediction.types'
import { cn } from '@/lib/utils'

interface FormTextFieldProps {
  form: UseFormReturn<PredictionInput>
  name: TextFieldName
  label: string
  placeholder?: string
  description?: string
  optional?: boolean
  autoComplete?: string
  className?: string
}

export function FormTextField({
  form,
  name,
  label,
  placeholder,
  description,
  optional = false,
  autoComplete = 'off',
  className,
}: FormTextFieldProps) {
  const {
    register,
    formState: { errors },
  } = form
  const error = errors[name]
  const id = `prediction-${name}`

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id} className="text-[13px] font-medium text-foreground">
          {label}
          {!optional && <span className="ml-0.5 text-primary-text" aria-hidden>*</span>}
          {!optional && <span className="sr-only"> (obligatoire)</span>}
        </Label>
        {optional && <span className="text-[11px] text-muted-foreground">Optionnel</span>}
      </div>
      <Input
        id={id}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : description ? `${id}-description` : undefined}
        className="h-10 rounded-xl border-input bg-card px-3 text-sm shadow-none dark:bg-background/70 focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
        {...register(name)}
      />
      {description && !error && (
        <p id={`${id}-description`} className="text-xs text-muted-foreground">
          {description}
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
