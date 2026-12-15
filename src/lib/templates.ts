import type { Faculty, Syllabus, SyllabusTemplate } from './types'
import { defaultSyllabus } from './defaults'
import {
  bulletLines,
  defaultMatrix,
  sharedBgfcFields,
  starterTeachingPlan,
} from './shared-bgfc'

function makeTemplate(
  partial: Omit<SyllabusTemplate, 'builtIn' | 'updatedAt' | 'syllabus'> & {
    syllabus: Syllabus
  }
): SyllabusTemplate {
  return {
    ...partial,
    builtIn: true,
    updatedAt: '2026-03-26',
  }
}

const educationSyllabus: Syllabus = {
  ...sharedBgfcFields(),
  courseCode: 'EDUC 101',
  courseTitle: 'FOUNDATIONS OF EDUCATION',
  programName: 'Bachelor of Elementary Education',
  instructorName: '',
  creditUnits: '3',
  contactNo: '',
  prerequisite: 'None',
  emailAddress: '',
  termAcademicYear: '2026-2027',
  hoursPerWeek: '3',
  courseDescription:
    'This course introduces the philosophical, historical, psychological, and sociological foundations of education, preparing future teachers to design learner-centered instruction aligned with Philippine educational standards.',
  programVision:
    'A premier teacher education program forming competent, caring, and committed educators for Bucas Grande and beyond.',
  programMission:
    'To prepare professional teachers who demonstrate mastery of content, pedagogy, and values for quality basic education.',
  programGoals: [
    'To produce licensed and competent professional teachers.',
    'To promote research-based and reflective teaching practice.',
    'To strengthen community engagement through education-related extension services.',
  ],
  pilos: [
    'PILO 1 - Demonstrate content knowledge and pedagogical competence appropriate to the teaching profession.',
    'PILO 2 - Design, implement, and assess learning experiences that respond to diverse learner needs.',
    'PILO 3 - Apply educational theories, research, and technology in instructional decision-making.',
    'PILO 4 - Communicate effectively with learners, parents, and education stakeholders.',
    'PILO 5 - Practice professional ethics, lifelong learning, and community involvement.',
  ],
  clos: [
    'CLO1 - Explain major philosophical and historical foundations of education.',
    'CLO2 - Relate psychological and sociological theories to classroom practice.',
    'CLO3 - Analyze Philippine education systems, policies, and frameworks.',
    'CLO4 - Design a learner-centered instructional activity grounded in educational foundations.',
    'CLO5 - Reflect on the professional identity and ethics of a beginning teacher.',
  ],
  piloCloMatrix: defaultMatrix(5, 5),
  teachingLearningPlan: starterTeachingPlan([
    { clo: 'CLO 1', topic: 'Philosophical & historical foundations', weeks: 'Weeks 1-4' },
    { clo: 'CLO 2', topic: 'Psychological & sociological foundations', weeks: 'Weeks 5-9' },
    { clo: 'CLO 3', topic: 'Philippine education system & policies', weeks: 'Weeks 10-14' },
    { clo: 'CLO 4', topic: 'Instructional design applications', weeks: 'Weeks 15-17' },
    { clo: 'CLO 5', topic: 'Teacher identity, ethics & reflection', weeks: 'Week 18' },
  ]),
  referencesList: bulletLines([
    'Ornstein, A. C., & Levine, D. U. Foundations of Education.',
    'Corpuz, B. B., & Salandanan, G. G. Principles of Teaching.',
    'DepEd curriculum and policy documents (latest issuances).',
  ]),
  websites: bulletLines([
    'https://www.deped.gov.ph/',
    'https://www.ched.gov.ph/',
  ]),
  referencesYearFilter: '',
  courseRequirements: [
    'Attendance and participation in all class activities.',
    'Submission of assignments, reflection papers, and examinations.',
    'Presentation of a micro-teaching or instructional activity.',
  ],
  preparedByName: '',
  preparedByTitle: 'Instructor',
}

const criminologySyllabus: Syllabus = {
  ...sharedBgfcFields(),
  courseCode: 'CRIM 101',
  courseTitle: 'INTRODUCTION TO CRIMINOLOGY',
  programName: 'Bachelor of Science in Criminology',
  instructorName: '',
  creditUnits: '3',
  contactNo: '',
  prerequisite: 'None',
  emailAddress: '',
  termAcademicYear: '2026-2027',
  hoursPerWeek: '3',
  courseDescription:
    'This course introduces the nature, scope, and foundations of criminology, including crime causation theories, criminal behavior, and the role of criminologists in law enforcement and public safety.',
  programVision:
    'A leading criminology program producing ethical, competent, and service-oriented public safety professionals.',
  programMission:
    'To develop criminology graduates with strong theoretical grounding, practical skills, and integrity for community peace and order.',
  programGoals: [
    'To produce board-ready and professionally competent criminologists.',
    'To promote research on crime prevention and community safety.',
    'To strengthen partnerships with law enforcement and justice agencies.',
  ],
  pilos: [
    'PILO 1 - Apply criminological theories and concepts to real-world crime and justice issues.',
    'PILO 2 - Analyze criminal behavior, causation, and prevention strategies.',
    'PILO 3 - Demonstrate professional competence in law enforcement and public safety contexts.',
    'PILO 4 - Communicate findings clearly through reports, briefings, and presentations.',
    'PILO 5 - Uphold ethics, human rights, and civic responsibility in criminology practice.',
  ],
  clos: [
    'CLO1 - Define criminology and explain its scope and related disciplines.',
    'CLO2 - Compare major theories of crime causation.',
    'CLO3 - Describe the criminal justice system and key institutions.',
    'CLO4 - Analyze a local crime/safety issue using criminological concepts.',
    'CLO5 - Demonstrate ethical reasoning in criminology-related case discussions.',
  ],
  piloCloMatrix: defaultMatrix(5, 5),
  teachingLearningPlan: starterTeachingPlan([
    { clo: 'CLO 1', topic: 'Nature and scope of criminology', weeks: 'Weeks 1-4' },
    { clo: 'CLO 2', topic: 'Theories of crime causation', weeks: 'Weeks 5-9' },
    { clo: 'CLO 3', topic: 'Criminal justice system overview', weeks: 'Weeks 10-14' },
    { clo: 'CLO 4', topic: 'Crime analysis & prevention', weeks: 'Weeks 15-17' },
    { clo: 'CLO 5', topic: 'Ethics & professional practice', weeks: 'Week 18' },
  ]),
  referencesList: bulletLines([
    'Siegel, L. J. Criminology: The Core.',
    'Manwong, R. K. Fundamentals of Criminology.',
    'PNP / DOJ references and relevant Philippine statutes.',
  ]),
  websites: bulletLines(['https://pnp.gov.ph/', 'https://www.doj.gov.ph/']),
  referencesYearFilter: '',
  courseRequirements: [
    'Attendance and participation in all class activities.',
    'Submission of assignments, case analyses, and examinations.',
    'Completion of a short crime/safety issue paper or presentation.',
  ],
  preparedByName: '',
  preparedByTitle: 'Instructor',
}

const businessSyllabus: Syllabus = {
  ...sharedBgfcFields(),
  courseCode: 'BUS 101',
  courseTitle: 'PRINCIPLES OF MANAGEMENT',
  programName: 'Bachelor of Science in Business Administration',
  instructorName: '',
  creditUnits: '3',
  contactNo: '',
  prerequisite: 'None',
  emailAddress: '',
  termAcademicYear: '2026-2027',
  hoursPerWeek: '3',
  courseDescription:
    'This course covers fundamental management principles including planning, organizing, leading, and controlling, with applications to business operations and entrepreneurial practice.',
  programVision:
    'A dynamic business program producing ethical, innovative, and globally competitive business professionals.',
  programMission:
    'To develop business graduates who apply management knowledge, entrepreneurial mindset, and social responsibility in organizations and communities.',
  programGoals: [
    'To produce competent business professionals and entrepreneurs.',
    'To promote research and innovation for local enterprise development.',
    'To strengthen industry linkages and community-based business initiatives.',
  ],
  pilos: [
    'PILO 1 - Apply management theories and tools to organizational problems.',
    'PILO 2 - Analyze business environments and recommend sound decisions.',
    'PILO 3 - Demonstrate leadership, teamwork, and communication in business settings.',
    'PILO 4 - Use quantitative and qualitative methods for business analysis.',
    'PILO 5 - Practice ethical, sustainable, and socially responsible business conduct.',
  ],
  clos: [
    'CLO1 - Explain the nature of management and the roles of managers.',
    'CLO2 - Apply planning and organizing concepts to a business scenario.',
    'CLO3 - Demonstrate leadership and motivation approaches in team tasks.',
    'CLO4 - Use controlling tools to evaluate organizational performance.',
    'CLO5 - Integrate ethics and sustainability into management decisions.',
  ],
  piloCloMatrix: defaultMatrix(5, 5),
  teachingLearningPlan: starterTeachingPlan([
    { clo: 'CLO 1', topic: 'Introduction to management & manager roles', weeks: 'Weeks 1-4' },
    { clo: 'CLO 2', topic: 'Planning and organizing', weeks: 'Weeks 5-9' },
    { clo: 'CLO 3', topic: 'Leading, motivation & teams', weeks: 'Weeks 10-14' },
    { clo: 'CLO 4', topic: 'Controlling & performance', weeks: 'Weeks 15-17' },
    { clo: 'CLO 5', topic: 'Ethics, CSR & sustainability', weeks: 'Week 18' },
  ]),
  referencesList: bulletLines([
    'Robbins, S. P., & Coulter, M. Management.',
    'Daft, R. L. Management.',
    'Selected Philippine MSME and entrepreneurship references.',
  ]),
  websites: bulletLines(['https://dti.gov.ph/', 'https://www.ched.gov.ph/']),
  referencesYearFilter: '',
  courseRequirements: [
    'Attendance and participation in all class activities.',
    'Submission of assignments, case studies, and examinations.',
    'Completion of a management mini-project or business case presentation.',
  ],
  preparedByName: '',
  preparedByTitle: 'Instructor',
}

export const builtInTemplates: SyllabusTemplate[] = [
  makeTemplate({
    id: 'builtin-it-pf101',
    name: 'PF 101 – Object Oriented Programming',
    faculty: 'information-technology',
    description:
      'Full BSIT sample syllabus based on the current BGFC course syllabus form.',
    syllabus: structuredClone(defaultSyllabus),
  }),
  makeTemplate({
    id: 'builtin-educ-101',
    name: 'EDUC 101 – Foundations of Education',
    faculty: 'education',
    description: 'Starter BEEd syllabus template for College of Education faculty.',
    syllabus: educationSyllabus,
  }),
  makeTemplate({
    id: 'builtin-crim-101',
    name: 'CRIM 101 – Introduction to Criminology',
    faculty: 'criminology',
    description: 'Starter BS Criminology syllabus template.',
    syllabus: criminologySyllabus,
  }),
  makeTemplate({
    id: 'builtin-bus-101',
    name: 'BUS 101 – Principles of Management',
    faculty: 'business',
    description: 'Starter BSBA syllabus template for business faculty.',
    syllabus: businessSyllabus,
  }),
]

export function getBuiltInTemplate(id: string): SyllabusTemplate | undefined {
  return builtInTemplates.find(t => t.id === id)
}

export const FACULTY_ORDER: Faculty[] = [
  'information-technology',
  'education',
  'criminology',
  'business',
]
