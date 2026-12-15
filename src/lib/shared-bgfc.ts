import type { Syllabus } from './types'

/** Shared BGFC institutional fields used across faculty templates. */
export function sharedBgfcFields(): Pick<
  Syllabus,
  | 'visionText'
  | 'missionIntro'
  | 'missionBullets'
  | 'institutionObjectives'
  | 'gradingComponents'
  | 'termGradeWeights'
  | 'gradingNote'
  | 'coursePolicies'
  | 'classroomManagementPolicies'
  | 'gradingRubricsNote'
  | 'reviewedByName'
  | 'reviewedByTitle'
  | 'approvedByName'
  | 'approvedByTitle'
> {
  return {
    visionText:
      'A premiere Academic Institution responsible for quality instruction and training for sustainable socio-economic, environmental and cultural advancement of Bucas Grande and the Global Philippines.',
    missionIntro: 'To provide Academic and Operational Excellence vis-a-vis:',
    missionBullets: [
      '1. Holistic Education;',
      '2. Competent Faculty & Staff;',
      '3. Meaningful Learning Experience;',
      '4. Culture & Research;',
      '5. Community Services;',
      '6. Administrative Efficiency and;',
      '7. Financial Sustainability.',
    ],
    institutionObjectives: [
      '1. Enhance student and faculty achievements through scholarship and development programs.',
      '2. Create an innovative and technologically advanced campus.',
      '3. Cultivate a culture of grace through research, extension, and community engagement.',
      '4. Elevate academic performance through evaluation and instructional innovation.',
      '5. Drive institutional growth through quality programs and strategic initiatives.',
    ],
    gradingComponents: [
      { name: 'Average Quiz', percent: '20%' },
      {
        name: 'Class Participation',
        percent: '20%',
        note: '(recitation, behavior, & hands on)',
      },
      { name: 'Project', percent: '15%' },
      { name: 'Attendance', percent: '5%' },
      { name: 'Major Exams', percent: '40%' },
    ],
    termGradeWeights: [
      { name: 'Prelim Grade', percent: '25%' },
      { name: 'Midterm Grade', percent: '25%' },
      { name: 'Prefinal Grade', percent: '25%' },
      { name: 'Final Grade', percent: '25%' },
    ],
    gradingNote: 'Note: Final Grade will be computed through averaging.',
    coursePolicies: [
      '1. Academic honesty is required at all times.',
      '2. Cheating is prohibited.',
      '3. Late submissions are subject to penalties unless justified.',
    ],
    classroomManagementPolicies: [
      '1. Observe punctuality and respect.',
      '2. Use gadgets only for academic purposes.',
      '3. Maintain professionalism and exclusivity during discussions.',
    ],
    gradingRubricsNote: '',
    reviewedByName: '',
    reviewedByTitle: 'Program Head',
    approvedByName: '',
    approvedByTitle: 'College Dean',
  }
}

/** Number LILO lines as "1. …", "2. …" (re-numbers if already prefixed). */
export function numberLilos(items: string[]): string[] {
  return items
    .map(item => item.trim())
    .filter(Boolean)
    .map((item, index) => {
      const bare = item.replace(/^\d+\.\s*/, '').trim()
      return `${index + 1}. ${bare}`
    })
}

/** Prefix each line with a bullet (idempotent). */
export function bulletLines(items: string[]): string[] {
  return items
    .map(item => item.trim())
    .filter(Boolean)
    .map(item => {
      const bare = item.replace(/^[•\-\*]\s*/, '').trim()
      return `• ${bare}`
    })
}

export function bulletAllocation(text: string): string {
  return bulletLines(text.split('\n')).join('\n')
}

export function withPlanBullets(
  row: Syllabus['teachingLearningPlan'][number]
): Syllabus['teachingLearningPlan'][number] {
  return {
    ...row,
    topics: bulletLines(row.topics),
    tlas: bulletLines(row.tlas),
    assessmentTasks: bulletLines(row.assessmentTasks),
    resources: bulletLines(row.resources),
    allocation: bulletAllocation(row.allocation),
  }
}

export function starterTeachingPlan(
  cloTopics: Array<{ clo: string; topic: string; weeks: string }>
): Syllabus['teachingLearningPlan'] {
  const rows: Syllabus['teachingLearningPlan'] = []
  const exams = [
    { label: 'PRELIM EXAMINATION', week: 'Week 4', hours: '(1 hour)' },
    { label: 'MIDTERM EXAMINATION', week: 'Week 9', hours: '(1 hour)' },
    { label: 'PRE-FINAL EXAMINATION', week: 'Week 14', hours: '(1 hour)' },
    { label: 'FINAL EXAMINATION', week: 'Week 18', hours: '(1 hour)' },
  ]

  cloTopics.forEach((item, index) => {
    rows.push(
      withPlanBullets({
        clos: item.clo,
        lilos: numberLilos([`Demonstrate understanding of ${item.topic}.`]),
        topics: [item.topic],
        tlas: ['Lecture and discussion', 'Guided practice / activity'],
        assessmentTasks: ['Written Quiz', 'Class Participation'],
        resources: ['Textbooks and references', 'Course presentations'],
        allocation: `(9 hours)\n${item.weeks}`,
      })
    )
    if (exams[index]) {
      rows.push(
        withPlanBullets({
          clos: '-',
          lilos: numberLilos(['Demonstrate mastery of concepts.']),
          topics: [exams[index].label],
          tlas: ['Written Examination'],
          assessmentTasks: [exams[index].label.replace(' EXAMINATION', ' Exam')],
          resources: [],
          allocation: `${exams[index].hours}\n${exams[index].week}`,
        })
      )
    }
  })

  return rows
}

export function defaultMatrix(piloCount: number, cloCount: number): boolean[][] {
  return Array.from({ length: piloCount }, (_, pi) =>
    Array.from({ length: cloCount }, (_, ci) => pi === ci || pi + 1 === ci)
  )
}
