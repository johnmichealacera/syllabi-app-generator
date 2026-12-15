export type GradingItem = {
  name: string
  percent: string
  note?: string
}

export type TeachingLearningRow = {
  clos: string
  lilos: string[]
  topics: string[]
  tlas: string[]
  assessmentTasks: string[]
  resources: string[]
  allocation: string
}

export type Syllabus = {
  courseCode: string
  courseTitle: string
  programName: string
  instructorName: string
  creditUnits: string
  contactNo: string
  prerequisite: string
  emailAddress: string
  termAcademicYear: string
  hoursPerWeek: string
  courseDescription: string

  visionText: string
  missionIntro: string
  missionBullets: string[]
  institutionObjectives: string[]

  programVision: string
  programMission: string
  programGoals: string[]

  pilos: string[]
  clos: string[]
  /** piloCloMatrix[piloIndex][cloIndex] */
  piloCloMatrix: boolean[][]

  teachingLearningPlan: TeachingLearningRow[]

  referencesList: string[]
  websites: string[]
  referencesYearFilter: string

  gradingComponents: GradingItem[]
  termGradeWeights: GradingItem[]
  gradingNote: string

  courseRequirements: string[]
  coursePolicies: string[]
  classroomManagementPolicies: string[]

  gradingRubricsNote: string

  preparedByName: string
  preparedByTitle: string
  reviewedByName: string
  reviewedByTitle: string
  approvedByName: string
  approvedByTitle: string
}

export type Faculty =
  | 'information-technology'
  | 'education'
  | 'criminology'
  | 'business'

export type SyllabusTemplate = {
  id: string
  name: string
  faculty: Faculty
  description: string
  builtIn: boolean
  syllabus: Syllabus
  updatedAt: string
}

export const FACULTY_LABELS: Record<Faculty, string> = {
  'information-technology': 'Information Technology',
  education: 'Education',
  criminology: 'Criminology',
  business: 'Business',
}

export type ExportFormat = 'copy' | 'pdf' | 'docx' | 'json'
export type ImportFormat = 'json'

export type ValidationError = {
  field: string
  message: string
}

export type AssessmentValidation = {
  total: number
  isValid: boolean
  remaining: number
}
