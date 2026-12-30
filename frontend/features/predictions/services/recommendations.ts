import type { PredictionInput } from '@/lib/types/prediction.types'
import type { Recommendation } from '@/features/predictions/types/prediction.types'

/**
 * Traduit les facteurs de risque détectés par le modèle en pistes
 * d'accompagnement concrètes pour l'équipe pédagogique.
 */
export function buildRecommendations(input: PredictionInput): Recommendation[] {
  const recommendations: Recommendation[] = []

  if (input.absences >= 10) {
    recommendations.push({
      title: 'Réduire l’absentéisme',
      description: `${input.absences} absences sont comptabilisées : un point régulier avec l’étudiant et la famille aiderait à limiter les cours manqués.`,
      priority: 'high',
    })
  }

  if (input.failures >= 1) {
    recommendations.push({
      title: 'Consolider les acquis des années précédentes',
      description: `${input.failures} échec${input.failures > 1 ? 's' : ''} antérieur${input.failures > 1 ? 's' : ''} : cibler les notions non maîtrisées avant d’aborder le programme en cours.`,
      priority: input.failures >= 2 ? 'high' : 'medium',
    })
  }

  if (input.studyHoursWeekly < 8) {
    recommendations.push({
      title: 'Structurer le travail personnel',
      description: `Avec ${input.studyHoursWeekly} h d’étude par semaine, un planning de 2 à 3 séances encadrées pourrait renforcer la régularité.`,
      priority: 'medium',
    })
  }

  if (!input.tutoring && !input.schoolSupport) {
    recommendations.push({
      title: 'Mettre en place un soutien ciblé',
      description: 'Aucun dispositif de soutien n’est activé : des séances de remédiation ou du tutorat entre pairs sont à envisager.',
      priority: 'medium',
    })
  }

  if (input.goOut >= 4 && input.studyHoursWeekly < 12) {
    recommendations.push({
      title: 'Équilibrer temps social et révisions',
      description: 'Les sorties fréquentes combinées à un temps d’étude limité peuvent fragiliser les résultats : aider l’étudiant à fixer des créneaux de révision.',
      priority: 'medium',
    })
  }

  if (input.weekdayAlcohol + input.weekendAlcohol >= 5 || input.health <= 2) {
    recommendations.push({
      title: 'Prendre en compte les facteurs de bien-être',
      description: 'Sommeil, santé et consommation d’alcool influencent la disponibilité cognitive : une orientation vers l’infirmerie ou le service de vie scolaire est conseillée.',
      priority: 'medium',
    })
  }

  if (input.familyRelation <= 2) {
    recommendations.push({
      title: 'Associer la famille au suivi',
      description: 'Le climat familial déclaré est tendu : un entretien tripartite permettrait d’aligner les attentes et le soutien à la maison.',
      priority: 'medium',
    })
  }

  if (input.previousGrade >= 14 && input.lastGrade >= 14 && input.wantsHigherEducation) {
    recommendations.push({
      title: 'Valoriser le potentiel',
      description: 'Le profil est solide et l’étudiant souhaite poursuivre ses études : proposer des travaux d’approfondissement ou un accompagnement d’orientation.',
      priority: 'low',
    })
  }

  if (recommendations.length === 0) {
    recommendations.push({
      title: 'Maintenir la dynamique actuelle',
      description: 'Aucun facteur de risque majeur n’a été détecté : poursuivre le suivi habituel et encourager la régularité.',
      priority: 'low',
    })
  }

  return recommendations.slice(0, 4)
}
