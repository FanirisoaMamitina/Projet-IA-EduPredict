'use client'

import { Controller, type UseFormReturn } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import type { PredictionInput, SwitchFieldName } from '@/features/predictions/types/prediction.types'
import { cn } from '@/lib/utils'

interface FormSwitchFieldProps {
  form: UseFormReturn<PredictionInput>
  name: SwitchFieldName
  label: string
  description: string
  className?: string
}

export function FormSwitchField({ form, name, label, description, className }: FormSwitchFieldProps) {
  const id = `prediction-${name}`

  return (
    <Controller
      control={form.control}
      name={name}
      render={({ field }) => (
        <div
          className={cn(
            'flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-3.5 py-3 transition-colors duration-200 ease-out hover:border-primary/25 dark:bg-background/40',
            className,
          )}
        >
          <div className="space-y-0.5">
            <Label htmlFor={id} className="block cursor-pointer text-[13px] font-medium text-foreground">
              {label}
            </Label>
            <p className="text-xs leading-relaxed text-muted-foreground text-pretty">{description}</p>
          </div>
          <Switch
            id={id}
            checked={field.value}
            onCheckedChange={(checked) => field.onChange(checked)}
            onBlur={field.onBlur}
          />
        </div>
      )}
    />
  )
}
