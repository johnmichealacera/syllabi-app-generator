import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  Packer,
  PageNumber,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
  VerticalAlign,
  ShadingType,
} from 'docx'
import { saveAs } from 'file-saver'
import type { Syllabus, TeachingLearningRow } from './types'
import { buildFinalText } from './format'
import { cloShortLabel, piloShortLabel } from './defaults'
import { validateReferencesYearFilter } from './validation'
import { copyToClipboard } from './utils'
import {
  PROPRIETARY_NOTICE_BODY,
  PROPRIETARY_NOTICE_TITLE,
} from './proprietary-notice'

/** Landscape page + margins matched to PF 101.docx */
const PAGE_WIDTH = 16834
const PAGE_HEIGHT = 11909
const MARGIN_TOP = 1138
const MARGIN_RIGHT = 850
const MARGIN_BOTTOM = 1138
const MARGIN_LEFT = 1310
const HEADER_DIST = 850
const FOOTER_DIST = 86
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT

const thinBorder = {
  style: BorderStyle.SINGLE,
  size: 4,
  color: '000000',
}
const borders = {
  top: thinBorder,
  bottom: thinBorder,
  left: thinBorder,
  right: thinBorder,
}

/** docx sizes are half-points (24 = 12pt). */
const FONT_PT_12 = 24

function p(
  text: string,
  opts?: { bold?: boolean; size?: number; center?: boolean; after?: number }
): Paragraph {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        font: 'Arial',
        size: opts?.size ?? FONT_PT_12,
        bold: opts?.bold,
      }),
    ],
    alignment: opts?.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    spacing: { after: opts?.after ?? 60 },
  })
}

function multiParas(
  lines: string[],
  opts?: { bold?: boolean; size?: number; center?: boolean }
): Paragraph[] {
  const cleaned = lines.length ? lines : ['']
  return cleaned.map(
    line =>
      new Paragraph({
        children: [
          new TextRun({
            text: line,
            font: 'Arial',
            size: opts?.size ?? FONT_PT_12,
            bold: opts?.bold,
          }),
        ],
        alignment: opts?.center ? AlignmentType.CENTER : AlignmentType.LEFT,
        spacing: { after: 40 },
      })
  )
}

function cell(
  content: string | Paragraph[],
  width: number,
  opts?: { bold?: boolean; shading?: string; center?: boolean; vCenter?: boolean }
): TableCell {
  const children =
    typeof content === 'string'
      ? multiParas(content.split('\n'), { bold: opts?.bold, center: opts?.center })
      : content

  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: opts?.shading
      ? { type: ShadingType.CLEAR, fill: opts.shading }
      : undefined,
    verticalAlign: opts?.vCenter ? VerticalAlign.CENTER : VerticalAlign.TOP,
    children:
      children.length > 0
        ? children
        : [
            new Paragraph({
              children: [
                new TextRun({ text: '', font: 'Arial', size: FONT_PT_12 }),
              ],
            }),
          ],
  })
}

function headerCell(text: string, width: number): TableCell {
  return cell(text, width, { bold: true, shading: 'D9E2F3', center: true, vCenter: true })
}

function sectionHeading(text: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [
      new TextRun({
        text,
        font: 'Arial',
        size: FONT_PT_12,
        bold: true,
      }),
    ],
    spacing: { before: 240, after: 120 },
  })
}

function proprietaryFooter(): Footer {
  return new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 },
        children: [
          new TextRun({
            text: PROPRIETARY_NOTICE_TITLE,
            font: 'Arial',
            size: 18,
            bold: true,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: PROPRIETARY_NOTICE_BODY,
            font: 'Arial',
            size: 16,
          }),
        ],
      }),
    ],
  })
}

async function loadSchoolLogo(): Promise<ImageRun | undefined> {
  try {
    const response = await fetch('/school-logo.png')
    const arrayBuffer = await response.arrayBuffer()
    return new ImageRun({
      data: arrayBuffer,
      transformation: { width: 64, height: 64 },
    })
  } catch (error) {
    console.warn('Could not load school logo for DOCX export:', error)
    return undefined
  }
}

/** Static F-ASA-013 form control header with school logo. */
function buildFormControlHeader(logo?: ImageRun): Table {
  // Match body table width so the repeating header is full-page (not left-biased).
  const logoW = Math.round(CONTENT_WIDTH * 0.08)
  const titleW = Math.round(CONTENT_WIDTH * 0.36)
  const labelW = Math.round(CONTENT_WIDTH * 0.1)
  const colonW = Math.round(CONTENT_WIDTH * 0.03)
  const valueW = Math.round(CONTENT_WIDTH * 0.1)
  const widths = [logoW, titleW, labelW, colonW, valueW, labelW, colonW, valueW]
  const used = widths.reduce((a, b) => a + b, 0)
  widths[1] += CONTENT_WIDTH - used
  const [wLogo, wTitle, wLabel, wColon, wValue] = widths
  const full = CONTENT_WIDTH

  const logoCell = new TableCell({
    borders,
    width: { size: wLogo, type: WidthType.DXA },
    rowSpan: 3,
    verticalAlign: VerticalAlign.CENTER,
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: logo
          ? [logo]
          : [
              new TextRun({
                text: 'BGFC',
                font: 'Arial',
                size: FONT_PT_12,
                bold: true,
              }),
            ],
      }),
    ],
  })

  return new Table({
    width: { size: full, type: WidthType.DXA },
    columnWidths: widths,
    alignment: AlignmentType.CENTER,
    rows: [
      new TableRow({
        children: [
          logoCell,
          cell('BUCAS GRANDE FOUNDATION COLLEGE', wTitle, {
            bold: true,
            center: true,
            vCenter: true,
          }),
          cell('Doc. No.', wLabel, { bold: true, vCenter: true }),
          cell(':', wColon, { center: true, vCenter: true }),
          cell('F-ASA-013', wValue, { vCenter: true }),
          cell('Eff. Date', wLabel, { bold: true, vCenter: true }),
          cell(':', wColon, { center: true, vCenter: true }),
          cell('03-26-26', wValue, { vCenter: true }),
        ],
      }),
      new TableRow({
        children: [
          cell('FORMS', wTitle, { bold: true, center: true, vCenter: true }),
          cell('Rev. No.', wLabel, { bold: true, vCenter: true }),
          cell(':', wColon, { center: true, vCenter: true }),
          cell('00', wValue, { vCenter: true }),
          cell('Pages', wLabel, { bold: true, vCenter: true }),
          cell(':', wColon, { center: true, vCenter: true }),
          new TableCell({
            borders,
            width: { size: wValue, type: WidthType.DXA },
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: 'Arial',
                    size: FONT_PT_12,
                  }),
                  new TextRun({
                    text: ' of ',
                    font: 'Arial',
                    size: FONT_PT_12,
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    font: 'Arial',
                    size: FONT_PT_12,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            borders,
            columnSpan: 7,
            width: { size: full - wLogo, type: WidthType.DXA },
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: 'COURSE SYLLABUS',
                    font: 'Arial',
                    size: FONT_PT_12,
                    bold: true,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  })
}

function buildHeaderTable(s: Syllabus): Table {
  const c1 = Math.round(CONTENT_WIDTH * 0.22)
  const c2 = Math.round(CONTENT_WIDTH * 0.28)
  const c3 = Math.round(CONTENT_WIDTH * 0.5)
  const full = CONTENT_WIDTH

  return new Table({
    width: { size: full, type: WidthType.DXA },
    columnWidths: [c1, c2, c3],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders,
            columnSpan: 3,
            width: { size: full, type: WidthType.DXA },
            children: multiParas([`${s.courseCode} – ${s.courseTitle}`], {
              bold: true,
              size: FONT_PT_12,
              center: true,
            }),
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            borders,
            columnSpan: 3,
            width: { size: full, type: WidthType.DXA },
            children: multiParas([s.programName], {
              size: FONT_PT_12,
              center: true,
            }),
          }),
        ],
      }),
      new TableRow({
        children: [
          cell('Course Code', c1, { bold: true }),
          cell(s.courseCode, c2),
          cell(`Instructor’s Name: ${s.instructorName}`, c3),
        ],
      }),
      new TableRow({
        children: [
          cell('Credit Units', c1, { bold: true }),
          cell(s.creditUnits, c2),
          cell(`Contact No.: ${s.contactNo}`, c3),
        ],
      }),
      new TableRow({
        children: [
          cell('Pre-requisites', c1, { bold: true }),
          cell(s.prerequisite, c2),
          cell(`Email Address: ${s.emailAddress}`, c3),
        ],
      }),
      new TableRow({
        children: [
          cell('Term / Academic Year', c1, { bold: true }),
          cell(s.termAcademicYear, c2),
          cell(`No. of Hours per Week: ${s.hoursPerWeek}`, c3),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            borders,
            columnSpan: 3,
            width: { size: full, type: WidthType.DXA },
            children: [
              ...multiParas(['Course Description:'], { bold: true }),
              ...multiParas(
                s.courseDescription ? s.courseDescription.split('\n') : ['']
              ),
            ],
          }),
        ],
      }),
    ],
  })
}

function threeColTable(
  headers: [string, string, string],
  bodies: [string, string, string],
  widths?: [number, number, number]
): Table {
  const equal = Math.floor(CONTENT_WIDTH / 3)
  const [w1, w2, w3] = widths ?? [equal, equal, equal]
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [w1, w2, w3],
    rows: [
      new TableRow({
        children: [
          headerCell(headers[0], w1),
          headerCell(headers[1], w2),
          headerCell(headers[2], w3),
        ],
      }),
      new TableRow({
        children: [
          cell(bodies[0], w1),
          cell(bodies[1], w2),
          cell(bodies[2], w3),
        ],
      }),
    ],
  })
}

function twoColTable(
  headers: [string, string],
  bodies: [string, string],
  widths?: [number, number]
): Table {
  const equal = Math.floor(CONTENT_WIDTH / 2)
  const [w1, w2] = widths ?? [equal, equal]
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [w1, w2],
    rows: [
      new TableRow({
        children: [headerCell(headers[0], w1), headerCell(headers[1], w2)],
      }),
      new TableRow({
        children: [cell(bodies[0], w1), cell(bodies[1], w2)],
      }),
    ],
  })
}

/** PILO | CLO as paired rows so print can page-break between rows. */
function outcomesTwoColTable(pilos: string[], clos: string[]): Table {
  const w1 = Math.round(CONTENT_WIDTH * 0.62)
  const w2 = Math.round(CONTENT_WIDTH * 0.38)
  const rowCount = Math.max(pilos.length, clos.length, 1)

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [w1, w2],
    rows: [
      new TableRow({
        children: [
          headerCell('Program Intended Learning Outcomes (PILOs)', w1),
          headerCell('Course Learning Outcomes (CLOs)', w2),
        ],
      }),
      ...Array.from({ length: rowCount }, (_, i) =>
        new TableRow({
          children: [cell(pilos[i] ?? '', w1), cell(clos[i] ?? '', w2)],
        })
      ),
    ],
  })
}

function matrixTable(s: Syllabus): Table {
  const cloCount = s.clos.length
  const firstW = 1200
  const restW = Math.floor((CONTENT_WIDTH - firstW) / Math.max(cloCount, 1))
  const widths = [firstW, ...Array.from({ length: cloCount }, () => restW)]

  const header = new TableRow({
    children: [
      headerCell('PILO', firstW),
      ...s.clos.map((clo, i) => headerCell(cloShortLabel(clo, i), restW)),
    ],
  })

  const rows = s.pilos.map((pilo, pi) => {
    const row = s.piloCloMatrix[pi] ?? []
    return new TableRow({
      children: [
        cell(piloShortLabel(pilo, pi), firstW, { bold: true }),
        ...s.clos.map((_, ci) =>
          cell(row[ci] ? '✔' : '', restW, { center: true, vCenter: true })
        ),
      ],
    })
  })

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: widths,
    rows: [header, ...rows],
  })
}

function planTable(rows: TeachingLearningRow[]): Table {
  const widths = [900, 1800, 1800, 1800, 1600, 1600, 1420]
  const headers = [
    'CLOs',
    'Lesson Intended Learning Outcomes (LILOs)',
    'Topics',
    'Teaching and Learning Activities (TLA’S)',
    'Assessment Tasks',
    'Instructional & Technological Resources',
    'Allocation Time / Week(s)',
  ]

  const headerRow = new TableRow({
    children: headers.map((h, i) => headerCell(h, widths[i])),
  })

  const bodyRows = rows.map(
    row =>
      new TableRow({
        children: [
          cell(row.clos, widths[0]),
          cell(row.lilos.join('\n'), widths[1]),
          cell(row.topics.join('\n'), widths[2]),
          cell(row.tlas.join('\n'), widths[3]),
          cell(row.assessmentTasks.join('\n'), widths[4]),
          cell(row.resources.join('\n'), widths[5]),
          cell(row.allocation, widths[6]),
        ],
      })
  )

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: widths,
    rows: [headerRow, ...bodyRows],
  })
}

function refsAndGradingTable(s: Syllabus): Table {
  const leftW = Math.floor(CONTENT_WIDTH * 0.55)
  const rightW = CONTENT_WIDTH - leftW
  const refs = validateReferencesYearFilter(s.referencesList, s.referencesYearFilter)
  const refLines = [
    'References:',
    ...refs,
    ...(s.websites.length ? ['WEBSITES:', ...s.websites] : []),
  ]

  const gradeLines = [
    'Grading System:',
    ...s.gradingComponents.map(item => {
      const note = item.note ? ` ${item.note}` : ''
      return `${item.name}  ${item.percent}${note}`
    }),
    '_______________________________________',
    'Total  100%',
    ...s.termGradeWeights.map(item => `${item.name}  ${item.percent}`),
    '_________________________________',
    'Total  100%',
    s.gradingNote,
  ].filter(Boolean)

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [leftW, rightW],
    rows: [
      new TableRow({
        children: [cell(refLines.join('\n'), leftW), cell(gradeLines.join('\n'), rightW)],
      }),
    ],
  })
}

function signaturesTable(s: Syllabus): Table {
  const w = Math.floor(CONTENT_WIDTH / 3)
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [w, w, w],
    rows: [
      new TableRow({
        children: [
          cell(
            `Prepared by:\n\n${s.preparedByName}\n${s.preparedByTitle}`,
            w
          ),
          cell(
            `Reviewed by:\n\n${s.reviewedByName}\n${s.reviewedByTitle}`,
            w
          ),
          cell(
            `Approved by:\n\n${s.approvedByName}\n${s.approvedByTitle}`,
            w
          ),
        ],
      }),
    ],
  })
}

export async function exportToClipboard(syllabus: Syllabus): Promise<void> {
  const text = buildFinalText(syllabus)
  await copyToClipboard(text)
}

export function exportToJSON(syllabus: Syllabus): void {
  const json = JSON.stringify(syllabus, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${syllabus.courseCode}_syllabus.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function importFromJSON(): Promise<Partial<Syllabus>> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'

    input.onchange = (event: Event) => {
      const file = (event.target as HTMLInputElement).files?.[0]
      if (!file) {
        reject(new Error('No file selected'))
        return
      }

      const reader = new FileReader()
      reader.onload = (e: ProgressEvent<FileReader>) => {
        try {
          const data = JSON.parse(e.target?.result as string)
          resolve(data)
        } catch {
          reject(new Error('Invalid JSON file'))
        }
      }
      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsText(file)
    }

    input.click()
  })
}

export async function exportToDocx(syllabus: Syllabus): Promise<void> {
  const missionBody = [syllabus.missionIntro, ...syllabus.missionBullets]
    .filter(Boolean)
    .join('\n')
  const logo = await loadSchoolLogo()

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: 'Arial', size: FONT_PT_12 },
        },
      },
      paragraphStyles: [
        {
          id: 'Heading1',
          name: 'Heading 1',
          basedOn: 'Normal',
          next: 'Normal',
          run: { font: 'Arial', size: FONT_PT_12, bold: true },
          paragraph: { spacing: { before: 240, after: 120 } },
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: PAGE_WIDTH, height: PAGE_HEIGHT },
            margin: {
              top: MARGIN_TOP,
              right: MARGIN_RIGHT,
              bottom: MARGIN_BOTTOM,
              left: MARGIN_LEFT,
              header: HEADER_DIST,
              footer: FOOTER_DIST,
              gutter: 0,
            },
          },
        },
        headers: {
          default: new Header({
            children: [buildFormControlHeader(logo), p('')],
          }),
        },
        footers: {
          default: proprietaryFooter(),
        },
        children: [
          buildHeaderTable(syllabus),
          sectionHeading("I. BGFC’s Vision, Mission, & General Objectives"),
          threeColTable(
            ['Vision', 'Mission', 'General Objectives'],
            [
              syllabus.visionText,
              missionBody,
              syllabus.institutionObjectives.join('\n'),
            ],
            [
              Math.round(CONTENT_WIDTH * 0.18),
              Math.round(CONTENT_WIDTH * 0.38),
              Math.round(CONTENT_WIDTH * 0.44),
            ]
          ),
          sectionHeading('II. Program Vision, Mission, & Goals'),
          threeColTable(
            ['Program Vision', 'Program Mission', 'Program Goals'],
            [
              syllabus.programVision,
              syllabus.programMission,
              syllabus.programGoals.join('\n'),
            ],
            [
              Math.round(CONTENT_WIDTH * 0.22),
              Math.round(CONTENT_WIDTH * 0.28),
              Math.round(CONTENT_WIDTH * 0.5),
            ]
          ),
          sectionHeading('III. Learning Outcomes'),
          outcomesTwoColTable(syllabus.pilos, syllabus.clos),
          sectionHeading('IV. PILO-CLO Matrix'),
          matrixTable(syllabus),
          sectionHeading('V. Teaching & Learning Plan'),
          planTable(syllabus.teachingLearningPlan),
          p(''),
          refsAndGradingTable(syllabus),
          sectionHeading('VI. Course Requirements & Policies'),
          threeColTable(
            [
              'Course Requirements',
              'Course Policies',
              'Classroom Management Policies',
            ],
            [
              syllabus.courseRequirements.join('\n'),
              syllabus.coursePolicies.join('\n'),
              syllabus.classroomManagementPolicies.join('\n'),
            ]
          ),
          sectionHeading('VII. Grading Rubrics'),
          ...(syllabus.gradingRubricsNote.trim()
            ? [p(syllabus.gradingRubricsNote)]
            : [p('')]),
          p(''),
          signaturesTable(syllabus),
        ],
      },
    ],
  })

  try {
    const blob = await Packer.toBlob(doc)
    saveAs(blob, `${syllabus.courseCode}_syllabus.docx`)
  } catch (error) {
    console.error('Failed to export DOCX:', error)
    throw new Error('Failed to export DOCX file')
  }
}

export const PRINT_SYLLABUS_EVENT = 'bgfc-print-syllabus'

export function exportToPDF(): void {
  window.dispatchEvent(new Event(PRINT_SYLLABUS_EVENT))
}
