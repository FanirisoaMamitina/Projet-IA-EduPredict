'use client'

import { PageHeader } from '@/components/shared/page-header'
import { AboutCard } from '@/features/settings/components/about-card'
import { AppearanceSettings } from '@/features/settings/components/appearance-settings'
import { ProfileForm } from '@/features/settings/components/profile-form'

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Paramètres"
        title="Profil et préférences"
        description="Gérez les informations de votre compte et personnalisez l’apparence de la plateforme."
      />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <ProfileForm />
        <div className="space-y-5">
          <AppearanceSettings />
          <AboutCard />
        </div>
      </div>
    </div>
  )
}
