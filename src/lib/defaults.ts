import type { Syllabus } from './types'
import { bulletLines, numberLilos, withPlanBullets } from './shared-bgfc'

/** Default syllabus seeded from the PF 101 college template. */
export const defaultSyllabus: Syllabus = {
  courseCode: 'PF 101',
  courseTitle: 'OBJECT ORIENTED PROGRAMMING',
  programName: 'Bachelor of Science in Information Technology',
  instructorName: 'JOHN MICHEAL M. ACERA',
  creditUnits: '3',
  contactNo: '09059666509',
  prerequisite: 'CC 102, CC 103',
  emailAddress: 'jm@johnmichealacera.com',
  termAcademicYear: '2026-2027',
  hoursPerWeek: '3',
  courseDescription:
    'This course introduces Object-Oriented Programming concepts and practices, focusing on classes/objects, inheritance, polymorphism, and encapsulation through hands-on JavaScript development, Git/GitHub workflows, and a playable capstone project.',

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

  programVision:
    'A dynamic college, empowered, excellence-driven committed to produce globally–competent and versatile learners for a more meaningful IT -based learning standards.',
  programMission:
    'A dynamic college, empowered, excellence-driven committed to produce globally–competent and versatile learners for a more meaningful IT -based learning standards.',
  programGoals: [
    'To produce knowledgeable and skilled ICT graduates.',
    'To promote research for community development.',
    'To establish project related to productivity and sustainability of industries.',
  ],

  pilos: [
    'PILO 1 - Apply knowledge of Computing, science and mathematics appropriate to the discipline. Understand best practices and standards and their application.',
    'PILO 2 - Analyze complex problems, and identify and define the computing requirements appropriate to its solution. Identify and analyze user needs and take them into account in the selection, creation, evaluation and administration of computer-based systems.',
    'PILO 3 - Design, implement, and evaluate computer-based systems, processes, components, or programs to meet desired needs and requirements under various constraints. Integrate IT-based solutions into the user environment effectively.',
    'PILO 4 - Apply knowledge through the use of current techniques, skills, tools and practices necessary for the IT profession.',
    'PILO 5 - Function effectively as member or leader of a development team recognizing the different roles within a team to accomplish a common goal. Assist in the creation of an effective IT project plan.',
    'PILO 6 - Communication effectively with the computing community and with society at the large about complex computing activities through logical writing, presentations, and clear instructions.',
    'PILO 7 - Analyze the local and global impact of computing information technology on individual, organizations, and society. Understand professional, ethical. Legal, security and social issues and responsibilities in the utilization of information technology.',
    'PILO 8 - Recognize the need for and engage in planning self-learning and improving performance as a foundation for continuing professional development.',
  ],
  clos: [
    'CLO1 - Explain Object-Oriented Programming and the four pillars (classes/objects, inheritance, polymorphism, encapsulation).',
    'CLO2 - Design and implement JavaScript class hierarchies with inheritance, method overriding, and encapsulation (e.g., private health).',
    'CLO3 - Build a working Fighter Arena (or equivalent) that demonstrates all four OOP pillars with playable controls and win logic.',
    'CLO4 - Apply Git/GitHub workflows for incremental development, checkpoints, and portfolio-ready submissions.',
    'CLO5 - Document, demo, and defend OOP design decisions; extend the starter beyond uncomment-only work with original features.',
  ],
  // rows = PILOs, cols = CLOs (CLO1..CLO5)
  piloCloMatrix: [
    [true, true, true, false, true],
    [true, true, true, false, false],
    [false, true, true, false, true],
    [false, true, true, true, true],
    [false, false, true, true, true],
    [false, false, true, false, true],
    [true, false, false, false, true],
    [false, false, true, true, true],
  ],

  teachingLearningPlan: [
    {
      clos: 'CLO 1',
      lilos: numberLilos([
        'Define OOP and why organized code matters.',
        'Identify the four pillars with simple examples.',
        'Relate OOP to real-world software.',
      ]),
      topics: [
        'What is OOP?',
        'Classes & Objects',
        'Inheritance',
        'Polymorphism',
        'Encapsulation',
      ],
      tlas: [
        'Lecture and discussion',
        'Live code walkthrough of one example showing all pillars',
        'Project reveal (Fighter Arena vision)',
      ],
      assessmentTasks: [
        'Written Quiz',
        'Short Essay',
        'Seat-work identifying pillars in sample code',
      ],
      resources: [
        'Textbooks and E-books',
        'Day 1 OOP & Git presentation',
        'Project reveal deck',
      ],
      allocation: '(11 hours)\nWeeks 1-4',
    },
    {
      clos: '-',
      lilos: numberLilos(['Demonstrate mastery of concepts.']),
      topics: ['PRELIM EXAMINATION'],
      tlas: ['Written Examination'],
      assessmentTasks: ['Prelim Exam'],
      resources: [],
      allocation: '(1 hour)\nWeek 4',
    },
    {
      clos: 'CLO 2',
      lilos: numberLilos([
        'Write classes and instantiate objects in JavaScript.',
        'Use extends and super.',
        'Override methods for polymorphic behavior.',
        'Protect state with private fields / getters.',
      ]),
      topics: [
        'JS class syntax',
        'Entity / base class patterns',
        'Fighter and subclasses (MeleeFighter / RangedFighter)',
        '#health, getHealth(), takeDamage()',
        'Game / match orchestration',
      ],
      tlas: [
        'Guided starter uncomment lab',
        'Console demos (console-demo.js)',
        'Hands-on coding in lab machines',
      ],
      assessmentTasks: [
        'Written Quiz',
        'Midterm console checkpoint',
        'Hands-on Activity',
      ],
      resources: [
        'Student starter repo',
        'VS Code / Node.js',
        'Day 2–3 OOP presentations',
      ],
      allocation: '(14 hours)\nWeeks 5-9',
    },
    {
      clos: '-',
      lilos: numberLilos(['Demonstrate mastery of concepts.']),
      topics: ['MIDTERM EXAMINATION'],
      tlas: ['Written Examination'],
      assessmentTasks: ['Midterm Exam'],
      resources: [],
      allocation: '(1 hour)\nWeek 9',
    },
    {
      clos: 'CLO 3',
      lilos: numberLilos([
        'Wire keyboard controls for two local players.',
        'Implement health bars / arena UI (DOM or Canvas).',
        'Enforce win condition and game loop updates.',
      ]),
      topics: [
        'Keyboard input & game loop',
        'DOM/Canvas rendering',
        'Collision / attack resolution (scoped)',
        'UI polish (health bars, winner announcement)',
      ],
      tlas: [
        'Project discussion walkthrough',
        'Pair playtesting',
        'Incremental feature commits',
      ],
      assessmentTasks: [
        'Written Quiz',
        'Working playable build',
        'Progress demos',
      ],
      resources: [
        'Capstone brief & rubrics',
        'Starter index.html + JS classes',
      ],
      allocation: '(14 hours)\nWeeks 10–14',
    },
    {
      clos: '-',
      lilos: numberLilos(['Demonstrate mastery of concepts.']),
      topics: ['PRE-FINAL EXAMINATION'],
      tlas: ['Written Examination'],
      assessmentTasks: ['Pre-final Exam'],
      resources: [],
      allocation: '(1 hour)\nWeek 14',
    },
    {
      clos: 'CLO4',
      lilos: numberLilos([
        'Use repo / commit / push / pull correctly.',
        'Maintain meaningful commit history for grading.',
        'Write a README with controls and how to run.',
      ]),
      topics: [
        'Git fundamentals (repo, commit, branch, remote)',
        'GitHub for submissions & portfolio',
        'Commit message discipline',
      ],
      tlas: [
        'Setup checklist (GitHub account)',
        'Workflow drills each lab session',
        'Checkpoint: 3+ meaningful commits',
      ],
      assessmentTasks: ['Written Quiz', 'Repo audit', 'Class Participation'],
      resources: [
        'Git / GitHub docs',
        'Lab machines with Git preinstalled',
      ],
      allocation:
        '(integrated across term; formal focus Weeks 2–6 & 15–16)',
    },
    {
      clos: 'CLO5',
      lilos: numberLilos([
        'Extend starter with original features (jump, polish, UI, extra fighter type).',
        'Demo and defend class design.',
        'Connect OOP skills to continuing professional practice.',
      ]),
      topics: [
        'Project extensions & stretch goals',
        'Design defense',
        'Portfolio packaging (screen record + GitHub link)',
      ],
      tlas: [
        'Final build lab time',
        'In-class demo / defense',
        'Peer feedback',
      ],
      assessmentTasks: [
        'Final project execution and defense',
        'Written Quiz (review)',
      ],
      resources: ['Project brief (100-pt rubric)', 'Student repos'],
      allocation: '(9 hours)\nWeeks 15–17',
    },
    {
      clos: 'CLO 5 (cont.)',
      lilos: numberLilos(['Synthesize pillars with shipped game.']),
      topics: ['Course review'],
      tlas: ['Review + showcase'],
      assessmentTasks: ['Written Quiz'],
      resources: ['Student repos'],
      allocation: '(2 hours)\nWeek 18',
    },
    {
      clos: '-',
      lilos: numberLilos(['Demonstrate mastery of concepts.']),
      topics: ['FINAL EXAMINATION'],
      tlas: ['Written Examination'],
      assessmentTasks: ['Final Exam'],
      resources: [],
      allocation: '(1 hour)\nWeek 18',
    },
  ].map(withPlanBullets),

  referencesList: bulletLines([
    'Object-Oriented JavaScript, 3rd Edition — Stoyan Stefanov & Kumar Chetan Sharma. Packt, 2017. ISBN 13: 978-1785889103',
    'Eloquent JavaScript, 4th Edition — Marijn Haverbeke. 2024. (Chapters on objects and classes)',
    'JavaScript: The Definitive Guide, 7th Edition — David Flanagan. O’Reilly, 2020.',
    'Head First Object-Oriented Analysis and Design — Brett McLaughlin, Gary Pollice, David West. O’Reilly.',
    'Pro Git, 2nd Edition — Scott Chacon & Ben Straub. Apress. (Free online)',
  ]),
  websites: bulletLines([
    'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_classes',
    'https://javascript.info/classes',
    'https://git-scm.com/book/en/v2',
    'https://docs.github.com/',
  ]),
  referencesYearFilter: '',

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

  courseRequirements: [
    'Attendance and participation in all class activities.',
    'Submission of assignments, projects, Laboratory Activities and examinations.',
    '- able to design/make wireframes or prototypes',
  ],
  coursePolicies: [
    '1. Academic honesty is required at all times.',
    '2. Cheating is prohibited.',
    '3. Late submissions are subject to penalties unless justified.',
  ],
  classroomManagementPolicies: [
    '1. Observe punctuality and respect.',
    '2. Use gadgets only for academic purposes.',
    '3. Maintain professionalism and exclusivity during discussions.',
    '- proper turn off of computers after use',
    '- arrange all the equipments used',
  ],

  gradingRubricsNote: '',

  preparedByName: 'JOHN MICHEAL M. ACERA',
  preparedByTitle: 'Instructor',
  reviewedByName: 'ROMNICK CANTA',
  reviewedByTitle: 'Program Head',
  approvedByName: 'ROMNICK CANTA',
  approvedByTitle: 'College Dean',
}

export function emptyTeachingRow(): import('./types').TeachingLearningRow {
  return {
    clos: '',
    lilos: [''],
    topics: [''],
    tlas: [''],
    assessmentTasks: [''],
    resources: [''],
    allocation: '',
  }
}

/** Blank syllabus for the Clear Form action (keeps one empty row so editors work). */
export function createEmptySyllabus(): Syllabus {
  return {
    courseCode: '',
    courseTitle: '',
    programName: '',
    instructorName: '',
    creditUnits: '',
    contactNo: '',
    prerequisite: '',
    emailAddress: '',
    termAcademicYear: '',
    hoursPerWeek: '',
    courseDescription: '',
    visionText: '',
    missionIntro: '',
    missionBullets: [''],
    institutionObjectives: [''],
    programVision: '',
    programMission: '',
    programGoals: [''],
    pilos: [''],
    clos: [''],
    piloCloMatrix: buildEmptyMatrix(1, 1),
    teachingLearningPlan: [emptyTeachingRow()],
    referencesList: [''],
    websites: [''],
    referencesYearFilter: '',
    gradingComponents: [{ name: '', percent: '' }],
    termGradeWeights: [{ name: '', percent: '' }],
    gradingNote: '',
    courseRequirements: [''],
    coursePolicies: [''],
    classroomManagementPolicies: [''],
    gradingRubricsNote: '',
    preparedByName: '',
    preparedByTitle: '',
    reviewedByName: '',
    reviewedByTitle: '',
    approvedByName: '',
    approvedByTitle: '',
  }
}

export function buildEmptyMatrix(piloCount: number, cloCount: number): boolean[][] {
  return Array.from({ length: piloCount }, () =>
    Array.from({ length: cloCount }, () => false)
  )
}

export function cloShortLabel(clo: string, index: number): string {
  const match = clo.match(/^CLO\s*\d+/i)
  if (match) return match[0].replace(/\s+/g, '')
  return `CLO${index + 1}`
}

export function piloShortLabel(pilo: string, index: number): string {
  const match = pilo.match(/^PILO\s*\d+/i)
  if (match) return match[0]
  return `PILO ${index + 1}`
}
