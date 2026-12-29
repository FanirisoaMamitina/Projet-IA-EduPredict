'use client'

import type { UseFormReturn } from 'react-hook-form'
import { FormSelectField } from '@/features/predictions/components/fields/form-select-field'
import { FormSwitchField } from '@/features/predictions/components/fields/form-switch-field'
import type { PredictionInput } from '@/features/predictions/types/prediction.types'
import {
  ALCOHOL_OPTIONS,
  FAMILY_RELATION_OPTIONS,
  HEALTH_OPTIONS,
} from '@/features/predictions/constants/scale-options'
import { EDUCATION_LEVEL_OPTIONS } from '@/lib/constants/prediction-options'

interface ExtraFactorsFieldsProps {
  form: UseFormReturn<PredictionInput>
}

export function ExtraFactorsFields({ form }: ExtraFactorsFieldsProps) {
  return (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <FormSelectField
        form={form}
        name="motherEducation"
        label="Niveau d’études de la mère"
        options={EDUCATION_LEVEL_OPTIONS}
      />
      <FormSelectField
        form={form}
        name="fatherEducation"
        label="Niveau d’études du père"
        options={EDUCATION_LEVEL_OPTIONS}
      />
      <FormSelectField form={form} name="health" label="État de santé déclaré" options={HEALTH_OPTIONS} />
      <FormSelectField
        form={form}
        name="familyRelation"
        label="Qualité de la relation familiale"
        options={FAMILY_RELATION_OPTIONS}
      />
      <FormSelectField
        form={form}
        name="weekdayAlcohol"
        label="Consommation d’alcool en semaine"
        options={ALCOHOL_OPTIONS}
      />
      <FormSelectField
        form={form}
        name="weekendAlcohol"
        label="Consommation d’alcool le week-end"
        options={ALCOHOL_OPTIONS}
      />
      <FormSwitchField
        form={form}
        name="wantsHigherEducation"
        label="Projet d’études supérieures"
        description="L’étudiant souhaite-t-il poursuivre ses études après le lycée ?"
        className="sm:col-span-2"
      />
    </div>
  )
}
