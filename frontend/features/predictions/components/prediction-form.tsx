'use client'

import type { UseFormReturn } from 'react-hook-form'
import { BookOpen, GraduationCap, Layers, Loader2, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FormSection } from '@/features/predictions/components/form-section'
import { AcademicFields } from '@/features/predictions/components/sections/academic-fields'
import { ExtraFactorsFields } from '@/features/predictions/components/sections/extra-factors-fields'
import { StudentFields } from '@/features/predictions/components/sections/student-fields'
import { StudyHabitsFields } from '@/features/predictions/components/sections/study-habits-fields'
import type { PredictionInput } from '@/features/predictions/types/prediction.types'

interface PredictionFormProps {
  form: UseFormReturn<PredictionInput>
  onSubmit: (values: PredictionInput) => void | Promise<void>
  isPending: boolean
}

export function PredictionForm({ form, onSubmit, isPending }: PredictionFormProps) {
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      aria-busy={isPending}
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-5 py-3.5 sm:px-7">
        <p className="text-xs text-muted-foreground">
          Les champs marqués d’un <span className="font-semibold text-primary-text">*</span> sont
          obligatoires.
        </p>
        <p className="text-xs font-medium text-muted-foreground">Formulaire en 4 étapes</p>
      </div>

      <FormSection
        index={1}
        icon={UserRound}
        title="Informations générales"
        description="Identité de l’étudiant et contexte scolaire dans lequel il évolue."
      >
        <StudentFields form={form} />
      </FormSection>

      <FormSection
        index={2}
        icon={GraduationCap}
        title="Informations académiques"
        description="Résultats récents, assiduité et dispositifs de soutien déjà en place."
      >
        <AcademicFields form={form} />
      </FormSection>

      <FormSection
        index={3}
        icon={BookOpen}
        title="Habitudes d’étude"
        description="Temps consacré au travail personnel et équilibre avec les loisirs."
      >
        <StudyHabitsFields form={form} />
      </FormSection>

      <FormSection
        index={4}
        icon={Layers}
        title="Facteurs complémentaires"
        description="Environnement familial, bien-être et projection vers les études supérieures."
      >
        <ExtraFactorsFields form={form} />
      </FormSection>

      <div className="flex flex-col-reverse gap-3 border-t border-border bg-muted/40 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary-text" aria-hidden />
          <span>
            Mode démonstration : les informations saisies restent stockées dans ce navigateur.
          </span>
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          className="h-11 shrink-0 rounded-xl px-6 text-sm font-semibold shadow-[0_14px_30px_-14px_var(--primary)] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0"
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Analyse du profil…
            </>
          ) : (
            <>
              <Sparkles className="size-4" aria-hidden />
              Lancer la prédiction
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
