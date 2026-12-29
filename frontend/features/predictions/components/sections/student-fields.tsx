'use client'

import type { UseFormReturn } from 'react-hook-form'
import { FormNumberField } from '@/features/predictions/components/fields/form-number-field'
import { FormSelectField } from '@/features/predictions/components/fields/form-select-field'
import { FormTextField } from '@/features/predictions/components/fields/form-text-field'
import type { PredictionInput } from '@/features/predictions/types/prediction.types'
import {
  AREA_OPTIONS,
  GENDER_OPTIONS,
  SCHOOL_TYPE_OPTIONS,
  TRACK_OPTIONS,
} from '@/lib/constants/prediction-options'

interface StudentFieldsProps {
  form: UseFormReturn<PredictionInput>
}

export function StudentFields({ form }: StudentFieldsProps) {
  return (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <FormTextField
        form={form}
        name="studentName"
        label="Nom complet de l’étudiant"
        placeholder="Ex. Léa Moreau"
        autoComplete="name"
      />
      <FormTextField
        form={form}
        name="studentCode"
        label="Matricule"
        placeholder="Ex. ETU-2026-142"
        optional
        description="Utile pour retrouver la prédiction dans l’historique."
      />
      <FormNumberField form={form} name="age" label="Âge" min={12} max={25} unit="ans" />
      <FormSelectField form={form} name="gender" label="Genre" options={GENDER_OPTIONS} />
      <FormSelectField form={form} name="studyTrack" label="Filière" options={TRACK_OPTIONS} />
      <FormSelectField
        form={form}
        name="schoolType"
        label="Type d’établissement"
        options={SCHOOL_TYPE_OPTIONS}
      />
      <FormSelectField
        form={form}
        name="area"
        label="Milieu de résidence"
        options={AREA_OPTIONS}
        className="sm:col-span-2"
      />
    </div>
  )
}
