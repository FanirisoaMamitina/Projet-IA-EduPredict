'use client'

import type { UseFormReturn } from 'react-hook-form'
import { FormNumberField } from '@/features/predictions/components/fields/form-number-field'
import { FormSwitchField } from '@/features/predictions/components/fields/form-switch-field'
import type { PredictionInput } from '@/features/predictions/types/prediction.types'

interface AcademicFieldsProps {
  form: UseFormReturn<PredictionInput>
}

export function AcademicFields({ form }: AcademicFieldsProps) {
  return (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <FormNumberField
        form={form}
        name="previousGrade"
        label="Note de l’avant-dernier relevé"
        min={0}
        max={20}
        step={0.25}
        unit="/20"
        hint="Moyenne générale du relevé précédent."
      />
      <FormNumberField
        form={form}
        name="lastGrade"
        label="Note du dernier relevé"
        min={0}
        max={20}
        step={0.25}
        unit="/20"
        hint="Dernière moyenne générale connue."
      />
      <FormNumberField
        form={form}
        name="failures"
        label="Échecs scolaires antérieurs"
        min={0}
        max={4}
        hint="Nombre de matières ou d’années échouées (0 à 4)."
      />
      <FormNumberField
        form={form}
        name="absences"
        label="Absences sur l’année"
        min={0}
        max={93}
        hint="Nombre total de demi-journées manquées (0 à 93)."
      />
      <FormSwitchField
        form={form}
        name="schoolSupport"
        label="Soutien scolaire de l’établissement"
        description="L’étudiant bénéficie-t-il d’un dispositif d’aide mis en place par l’établissement ?"
        className="sm:col-span-2"
      />
    </div>
  )
}
