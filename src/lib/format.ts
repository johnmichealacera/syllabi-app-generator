import type { Syllabus } from './types'
import { cloShortLabel, piloShortLabel } from './defaults'
import { validateReferencesYearFilter } from './validation'

function bullets(items: string[]): string[] {
  return items.filter(Boolean).map(item => item)
}

function joinLines(items: string[]): string {
  return bullets(items).join('\n')
}

/**
 * Builds plain-text syllabus matching the PF 101 college format.
 */
export function buildFinalText(syllabus: Syllabus): string {
  const lines: string[] = []
  const title = `${syllabus.courseCode} – ${syllabus.courseTitle}`

  lines.push('BUCAS GRANDE FOUNDATION COLLEGE')
  lines.push('FORMS\tDoc. No.: F-ASA-013\tEff. Date: 03-26-26')
  lines.push('\tRev. No.: 00\tPages: _ of 9')
  lines.push('COURSE SYLLABUS')
  lines.push('')
  lines.push(title)
  lines.push(syllabus.programName)
  lines.push('')
  lines.push(`Course Code\t${syllabus.courseCode}\tInstructor’s Name: ${syllabus.instructorName}`)
  lines.push(`Credit Units\t${syllabus.creditUnits}\tContact No.: ${syllabus.contactNo}`)
  lines.push(`Pre-requisites\t${syllabus.prerequisite}\tEmail Address: ${syllabus.emailAddress}`)
  lines.push(
    `Term / Academic Year\t${syllabus.termAcademicYear}\tNo. of Hours per Week\t${syllabus.hoursPerWeek}`
  )
  lines.push('')
  lines.push('Course Description:')
  if (syllabus.courseDescription.trim()) {
    lines.push(syllabus.courseDescription)
  }
  lines.push('')

  lines.push("I. BGFC’s Vision, Mission, & General Objectives")
  lines.push('Vision\tMission\tGeneral Objectives')
  lines.push(
    [
      syllabus.visionText,
      [syllabus.missionIntro, ...syllabus.missionBullets].filter(Boolean).join('\n'),
      joinLines(syllabus.institutionObjectives),
    ].join('\t')
  )
  lines.push('')

  lines.push('II. Program Vision, Mission, & Goals')
  lines.push('Program Vision\tProgram Mission\tProgram Goals')
  lines.push(
    [syllabus.programVision, syllabus.programMission, joinLines(syllabus.programGoals)].join(
      '\t'
    )
  )
  lines.push('')

  lines.push('III. Learning Outcomes')
  lines.push('Program Intended Learning Outcomes (PILOs)\tCourse Learning Outcomes (CLOs)')
  lines.push([joinLines(syllabus.pilos), joinLines(syllabus.clos)].join('\t'))
  lines.push('')

  lines.push('IV. PILO-CLO Matrix')
  const cloHeaders = syllabus.clos.map((clo, i) => cloShortLabel(clo, i))
  lines.push(['PILO', ...cloHeaders].join('\t'))
  syllabus.pilos.forEach((pilo, pi) => {
    const row = syllabus.piloCloMatrix[pi] ?? []
    const cells = cloHeaders.map((_, ci) => (row[ci] ? '✔' : ''))
    lines.push([piloShortLabel(pilo, pi), ...cells].join('\t'))
  })
  lines.push('')

  lines.push('V. Teaching & Learning Plan')
  lines.push(
    [
      'CLOs',
      'Lesson Intended Learning Outcomes (LILOs)',
      'Topics',
      'Teaching and Learning Activities (TLA’S)',
      'Assessment Tasks',
      'Instructional & Technological Resources',
      'Allocation Time / Week(s)',
    ].join('\t')
  )
  syllabus.teachingLearningPlan.forEach(row => {
    lines.push(
      [
        row.clos,
        joinLines(row.lilos),
        joinLines(row.topics),
        joinLines(row.tlas),
        joinLines(row.assessmentTasks),
        joinLines(row.resources),
        row.allocation,
      ].join('\t')
    )
  })
  lines.push('')

  lines.push('References:')
  const filteredRefs = validateReferencesYearFilter(
    syllabus.referencesList,
    syllabus.referencesYearFilter
  )
  filteredRefs.forEach(ref => lines.push(ref))
  if (syllabus.websites.length) {
    lines.push('WEBSITES:')
    syllabus.websites.forEach(url => lines.push(url))
  }
  lines.push('')

  lines.push('Grading System:')
  syllabus.gradingComponents.forEach(item => {
    const note = item.note ? ` ${item.note}` : ''
    lines.push(`${item.name}\t${item.percent}${note}`)
  })
  lines.push('_______________________________________')
  lines.push('Total\t100%')
  syllabus.termGradeWeights.forEach(item => {
    lines.push(`${item.name}\t${item.percent}`)
  })
  lines.push('_________________________________')
  lines.push('Total\t100%')
  if (syllabus.gradingNote.trim()) {
    lines.push(syllabus.gradingNote)
  }
  lines.push('')

  lines.push('VI. Course Requirements & Policies')
  lines.push('Course Requirements\tCourse Policies\tClassroom Management Policies')
  lines.push(
    [
      joinLines(syllabus.courseRequirements),
      joinLines(syllabus.coursePolicies),
      joinLines(syllabus.classroomManagementPolicies),
    ].join('\t')
  )
  lines.push('')

  lines.push('VII. Grading Rubrics')
  if (syllabus.gradingRubricsNote.trim()) {
    lines.push(syllabus.gradingRubricsNote)
  }
  lines.push('')

  lines.push(`Prepared by:\n${syllabus.preparedByName}\n${syllabus.preparedByTitle}`)
  lines.push('')
  lines.push(`Reviewed by:\n${syllabus.reviewedByName}\n${syllabus.reviewedByTitle}`)
  lines.push('')
  lines.push(`Approved by:\n${syllabus.approvedByName}\n${syllabus.approvedByTitle}`)

  return lines.join('\n')
}
