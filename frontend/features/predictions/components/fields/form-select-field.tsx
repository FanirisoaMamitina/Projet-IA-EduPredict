'use client'

import { Controller, type UseFormReturn } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { PredictionInput, SelectFieldName } from '@/features/predictions/types/prediction.types'
import { cn } from '@/lib/utils'

interface FormSelectFieldProps {
  form: UseFormReturn<PredictionInput>
  name: SelectFieldName
  label: string
  options: ReadonlyArray<{ value: string | number; label: string }>
  hint?: string
  className?: string
}

export function FormSelectField({
  form,
  name,
  label,
  options,
  hint,
  className,
}: FormSelectFieldProps) {
  const error = form.formState.errors[name]
  const id = `prediction-${name}`
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className={cn('space-y-1.5', className)}>
      <Label htmlFor={id} className="text-[13px] font-medium text-foreground">
        {label}
        <span className="ml-0.5 text-primary-text" aria-hidden>*</span>
        <span className="sr-only"> (obligatoire)</span>
      </Label>
      <Controller
        control={form.control}
        name={name}
        render={({ field }) => (
          <Select<string | number>
            items={options}
            value={field.value}
            onValueChange={(value) => field.onChange(value)}
          >
            <SelectTrigger
              id={id}
              onBlur={field.onBlur}
              aria-invalid={Boolean(error)}
              aria-describedby={describedBy}
              className="h-10 w-full rounded-xl border-input bg-card px-3 text-sm dark:bg-background/70 focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value} className="py-1.5">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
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
