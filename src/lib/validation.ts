import { z } from 'zod'
import type { AssessmentValidation, GradingItem } from './types'

export const syllabusSchema = z.object({
  courseCode: z.string().min(1, 'Course code is required'),
  courseTitle: z.string().min(1, 'Course title is required'),
  programName: z.string().min(1, 'Program name is required'),
  instructorName: z.string().min(1, 'Instructor name is required'),
  creditUnits: z.string().min(1, 'Credit units is required'),
  contactNo: z.string(),
  prerequisite: z.string(),
  emailAddress: z.string(),
  termAcademicYear: z.string().min(1, 'Term / Academic Year is required'),
  hoursPerWeek: z.string().min(1, 'Hours per week is required'),
  courseDescription: z.string(),

  visionText: z.string().min(1, 'Vision text is required'),
  missionIntro: z.string(),
  missionBullets: z.array(z.string()).min(1),
  institutionObjectives: z.array(z.string()).min(1),

  programVision: z.string().min(1),
  programMission: z.string().min(1),
  programGoals: z.array(z.string()).min(1),

  pilos: z.array(z.string().min(1)).min(1),
  clos: z.array(z.string().min(1)).min(1),
  piloCloMatrix: z.array(z.array(z.boolean())),

  teachingLearningPlan: z
    .array(
      z.object({
        clos: z.string(),
        lilos: z.array(z.string()),
        topics: z.array(z.string()),
        tlas: z.array(z.string()),
        assessmentTasks: z.array(z.string()),
        resources: z.array(z.string()),
        allocation: z.string(),
      })
    )
    .min(1),

  referencesList: z.array(z.string()).min(1),
  websites: z.array(z.string()),
  referencesYearFilter: z.string(),

  gradingComponents: z
    .array(
      z.object({
        name: z.string().min(1),
        percent: z.string().min(1),
        note: z.string().optional(),
      })
    )
    .min(1),
  termGradeWeights: z
    .array(
      z.object({
        name: z.string().min(1),
        percent: z.string().min(1),
        note: z.string().optional(),
      })
    )
    .min(1),
  gradingNote: z.string(),

  courseRequirements: z.array(z.string()).min(1),
  coursePolicies: z.array(z.string()).min(1),
  classroomManagementPolicies: z.array(z.string()).min(1),

  gradingRubricsNote: z.string(),

  preparedByName: z.string().min(1),
  preparedByTitle: z.string().min(1),
  reviewedByName: z.string(),
  reviewedByTitle: z.string().min(1),
  approvedByName: z.string(),
  approvedByTitle: z.string().min(1),
})

export type SyllabusFormData = z.infer<typeof syllabusSchema>

export function validateAssessmentTotal(items: GradingItem[]): AssessmentValidation {
  let total = 0

  for (const item of items) {
    const match = item.percent.match(/(\d+(?:\.\d+)?)/)
    if (match) {
      total += parseFloat(match[1])
    }
  }

  return {
    total: Math.round(total * 100) / 100,
    isValid: Math.abs(total - 100) < 0.01,
    remaining: Math.round((100 - total) * 100) / 100,
  }
}

/** Legacy string form: "Major Exams – 40%" */
export function validateAssessmentTotalFromStrings(
  assessmentItems: string[]
): AssessmentValidation {
  let total = 0
  for (const item of assessmentItems) {
    const match = item.match(/(\d+(?:\.\d+)?)%/)
    if (match) total += parseFloat(match[1])
  }
  return {
    total: Math.round(total * 100) / 100,
    isValid: Math.abs(total - 100) < 0.01,
    remaining: Math.round((100 - total) * 100) / 100,
  }
}

export function validateReferencesYearFilter(
  references: string[],
  yearFilter: string
): string[] {
  if (!yearFilter.trim()) {
    return references
  }

  const filtered: string[] = []

  for (const ref of references) {
    const yearMatch = ref.match(/\b(19|20)\d{2}\b/)

    if (!yearMatch) {
      filtered.push(ref)
      continue
    }

    const year = parseInt(yearMatch[0])

    if (yearFilter.includes('+')) {
      const minYear = parseInt(yearFilter.replace('+', ''))
      if (year >= minYear) filtered.push(ref)
    } else if (yearFilter.includes('-')) {
      const [minStr, maxStr] = yearFilter.split('-')
      const minYear = parseInt(minStr)
      const maxYear = parseInt(maxStr)
      if (year >= minYear && year <= maxYear) filtered.push(ref)
    } else if (yearFilter.startsWith('>=')) {
      const minYear = parseInt(yearFilter.replace('>=', ''))
      if (year >= minYear) filtered.push(ref)
    } else if (yearFilter.startsWith('<=')) {
      const maxYear = parseInt(yearFilter.replace('<=', ''))
      if (year <= maxYear) filtered.push(ref)
    } else {
      const targetYear = parseInt(yearFilter)
      if (year === targetYear) filtered.push(ref)
    }
  }

  return filtered
}
