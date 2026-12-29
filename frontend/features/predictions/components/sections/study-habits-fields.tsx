'use client'

import type { UseFormReturn } from 'react-hook-form'
import { FormNumberField } from '@/features/predictions/components/fields/form-number-field'
import { FormSelectField } from '@/features/predictions/components/fields/form-select-field'
import { FormSwitchField } from '@/features/predictions/components/fields/form-switch-field'
import type { PredictionInput } from '@/features/predictions/types/prediction.types'
import {
  FREE_TIME_OPTIONS,
  GO_OUT_OPTIONS,
} from '@/features/predictions/constants/scale-options'

interface StudyHabitsFieldsProps {
  form: UseFormReturn<PredictionInput>
}

export function StudyHabitsFields({ form }: StudyHabitsFieldsProps) {
  return (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <FormNumberField
        form={form}
        name="studyHoursWeekly"
        label="Temps d’étude personnel"
        min={0}
        max={40}
        unit="h"
        hint="Heures de travail personnel par semaine, hors cours."
        className="sm:col-span-2"
      />
      <FormSelectField
        form={form}
        name="freeTime"
        label="Temps libre après les cours"
        options={FREE_TIME_OPTIONS}
      />
      <FormSelectField form={form} name="goOut" label="Sorties entre amis" options={GO_OUT_OPTIONS} />
      <FormSwitchField
        form={form}
        name="tutoring"
        label="Cours particuliers"
        description="L’étudiant suit-il des cours payants en dehors de l’établissement ?"
        className="sm:col-span-2"
      />
      <FormSwitchField
        form={form}
        name="extracurricular"
        label="Activité extrascolaire"
        description="Pratique-t-il une activité artistique, sportive ou associative régulière ?"
        className="sm:col-span-2"
      />
    </div>
  )
}
