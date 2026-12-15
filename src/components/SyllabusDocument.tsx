'use client'

import React from 'react'
import type { Syllabus } from '@/lib/types'
import { cloShortLabel, piloShortLabel } from '@/lib/defaults'
import { validateReferencesYearFilter } from '@/lib/validation'
import { SyllabusFormHeader } from './SyllabusFormHeader'

interface SyllabusDocumentProps {
  syllabus: Syllabus
  className?: string
  /** When false, omit form header (used when a repeating print header is supplied). */
  showFormHeader?: boolean
}

function CellList({ items }: { items: string[] }) {
  return (
    <div className="space-y-1">
      {items.filter(Boolean).map((item, i) => (
        <p key={i}>{item}</p>
      ))}
    </div>
  )
}

export function SyllabusDocument({
  syllabus,
  className,
  showFormHeader = true,
}: SyllabusDocumentProps) {
  const refs = validateReferencesYearFilter(
    syllabus.referencesList,
    syllabus.referencesYearFilter
  )
  const missionBody = [syllabus.missionIntro, ...syllabus.missionBullets].filter(
    Boolean
  )

  return (
    <div
      className={`syllabus-doc space-y-6 text-[12pt] text-gray-900 ${className ?? ''}`}
      style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
    >
      {showFormHeader && <SyllabusFormHeader className="mb-4" />}

      <table className="w-full border-collapse border border-gray-800">
        <tbody>
          <tr>
            <td
              colSpan={3}
              className="border border-gray-800 p-2 font-bold text-center"
            >
              {syllabus.courseCode} – {syllabus.courseTitle}
            </td>
          </tr>
          <tr>
            <td colSpan={3} className="border border-gray-800 p-2 text-center">
              {syllabus.programName}
            </td>
          </tr>
          <tr>
            <td className="border border-gray-800 p-2 font-semibold w-[22%]">
              Course Code
            </td>
            <td className="border border-gray-800 p-2 w-[28%]">{syllabus.courseCode}</td>
            <td className="border border-gray-800 p-2">
              Instructor’s Name: {syllabus.instructorName}
            </td>
          </tr>
          <tr>
            <td className="border border-gray-800 p-2 font-semibold">Credit Units</td>
            <td className="border border-gray-800 p-2">{syllabus.creditUnits}</td>
            <td className="border border-gray-800 p-2">
              Contact No.: {syllabus.contactNo}
            </td>
          </tr>
          <tr>
            <td className="border border-gray-800 p-2 font-semibold">Pre-requisites</td>
            <td className="border border-gray-800 p-2">{syllabus.prerequisite}</td>
            <td className="border border-gray-800 p-2">
              Email Address: {syllabus.emailAddress}
            </td>
          </tr>
          <tr>
            <td className="border border-gray-800 p-2 font-semibold">
              Term / Academic Year
            </td>
            <td className="border border-gray-800 p-2">{syllabus.termAcademicYear}</td>
            <td className="border border-gray-800 p-2">
              No. of Hours per Week: {syllabus.hoursPerWeek}
            </td>
          </tr>
          <tr>
            <td colSpan={3} className="border border-gray-800 p-2">
              <p className="font-semibold mb-1">Course Description:</p>
              <p className="whitespace-pre-wrap">{syllabus.courseDescription}</p>
            </td>
          </tr>
        </tbody>
      </table>

      <section>
        <h2 className="mb-2 font-bold">
          I. BGFC’s Vision, Mission, & General Objectives
        </h2>
        <table className="w-full border-collapse border border-gray-800 table-fixed">
          <colgroup>
            <col className="w-[18%]" />
            <col className="w-[38%]" />
            <col className="w-[44%]" />
          </colgroup>
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-gray-800 p-2 text-left font-bold">Vision</th>
              <th className="border border-gray-800 p-2 text-left font-bold">Mission</th>
              <th className="border border-gray-800 p-2 text-left font-bold">
                General Objectives
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-800 p-2 align-top">
                {syllabus.visionText}
              </td>
              <td className="border border-gray-800 p-2 align-top">
                <CellList items={missionBody} />
              </td>
              <td className="border border-gray-800 p-2 align-top">
                <CellList items={syllabus.institutionObjectives} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2 className="mb-2 font-bold">
          II. Program Vision, Mission, & Goals
        </h2>
        <table className="w-full border-collapse border border-gray-800 table-fixed">
          <colgroup>
            <col className="w-[22%]" />
            <col className="w-[28%]" />
            <col className="w-[50%]" />
          </colgroup>
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-gray-800 p-2 text-left font-bold">
                Program Vision
              </th>
              <th className="border border-gray-800 p-2 text-left font-bold">
                Program Mission
              </th>
              <th className="border border-gray-800 p-2 text-left font-bold">
                Program Goals
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-800 p-2 align-top">
                {syllabus.programVision}
              </td>
              <td className="border border-gray-800 p-2 align-top">
                {syllabus.programMission}
              </td>
              <td className="border border-gray-800 p-2 align-top">
                <CellList items={syllabus.programGoals} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="print-allow-break">
        <h2 className="mb-2 font-bold">III. Learning Outcomes</h2>
        {/*
          One PILO/CLO pair per row keeps a 2-column table while letting the
          browser break between rows (a single tall cell gets clipped in print).
        */}
        <table className="print-outcomes-table w-full table-fixed border-collapse border border-gray-800">
          <colgroup>
            <col className="w-[62%]" />
            <col className="w-[38%]" />
          </colgroup>
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-gray-800 p-2 text-left font-bold">
                Program Intended Learning Outcomes (PILOs)
              </th>
              <th className="border border-gray-800 p-2 text-left font-bold">
                Course Learning Outcomes (CLOs)
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from(
              {
                length: Math.max(syllabus.pilos.length, syllabus.clos.length, 1),
              },
              (_, i) => (
                <tr key={i}>
                  <td className="border border-gray-800 p-2 align-top">
                    {syllabus.pilos[i] ?? ''}
                  </td>
                  <td className="border border-gray-800 p-2 align-top">
                    {syllabus.clos[i] ?? ''}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </section>

      <section>
        <h2 className="mb-2 font-bold">IV. PILO-CLO Matrix</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-800">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-gray-800 p-2 text-left font-bold">PILO</th>
                {syllabus.clos.map((clo, i) => (
                  <th
                    key={i}
                    className="border border-gray-800 p-2 text-center font-bold"
                  >
                    {cloShortLabel(clo, i)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {syllabus.pilos.map((pilo, pi) => (
                <tr key={pi}>
                  <td className="border border-gray-800 p-2 font-medium">
                    {piloShortLabel(pilo, pi)}
                  </td>
                  {syllabus.clos.map((_, ci) => (
                    <td key={ci} className="border border-gray-800 p-2 text-center">
                      {syllabus.piloCloMatrix[pi]?.[ci] ? '✔' : ''}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-2 font-bold">V. Teaching & Learning Plan</h2>
        <div className="overflow-x-auto print:overflow-visible">
          <table className="print-allow-break w-full border-collapse border border-gray-800">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-gray-800 p-1 text-left font-bold">CLOs</th>
                <th className="border border-gray-800 p-1 text-left font-bold">LILOs</th>
                <th className="border border-gray-800 p-1 text-left font-bold">Topics</th>
                <th className="border border-gray-800 p-1 text-left font-bold">TLAs</th>
                <th className="border border-gray-800 p-1 text-left font-bold">
                  Assessment Tasks
                </th>
                <th className="border border-gray-800 p-1 text-left font-bold">
                  Resources
                </th>
                <th className="border border-gray-800 p-1 text-left font-bold">
                  Allocation
                </th>
              </tr>
            </thead>
            <tbody>
              {syllabus.teachingLearningPlan.map((row, i) => (
                <tr key={i}>
                  <td className="border border-gray-800 p-1 align-top">{row.clos}</td>
                  <td className="border border-gray-800 p-1 align-top">
                    <CellList items={row.lilos} />
                  </td>
                  <td className="border border-gray-800 p-1 align-top">
                    <CellList items={row.topics} />
                  </td>
                  <td className="border border-gray-800 p-1 align-top">
                    <CellList items={row.tlas} />
                  </td>
                  <td className="border border-gray-800 p-1 align-top">
                    <CellList items={row.assessmentTasks} />
                  </td>
                  <td className="border border-gray-800 p-1 align-top">
                    <CellList items={row.resources} />
                  </td>
                  <td className="border border-gray-800 p-1 align-top whitespace-pre-wrap">
                    {row.allocation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <table className="refs-grading-table w-full table-fixed border-collapse border border-gray-800">
        <colgroup>
          <col className="w-1/2" />
          <col className="w-1/2" />
        </colgroup>
        <tbody>
          <tr>
            <td className="border border-gray-800 p-3 align-top w-1/2">
              <p className="font-bold mb-2">References:</p>
              <CellList items={refs} />
              {syllabus.websites.length > 0 && (
                <>
                  <p className="font-bold mt-3 mb-1">WEBSITES:</p>
                  <CellList items={syllabus.websites} />
                </>
              )}
            </td>
            <td className="border border-gray-800 p-3 align-top w-1/2">
              <p className="font-bold mb-2">Grading System:</p>
              <div className="space-y-1">
                {syllabus.gradingComponents.map((item, i) => (
                  <div key={i} className="flex justify-between gap-2">
                    <span>
                      {item.name}
                      {item.note ? ` ${item.note}` : ''}
                    </span>
                    <span className="font-medium">{item.percent}</span>
                  </div>
                ))}
                <div className="border-t border-gray-400 pt-1 flex justify-between font-semibold">
                  <span>Total</span>
                  <span>100%</span>
                </div>
                {syllabus.termGradeWeights.map((item, i) => (
                  <div key={i} className="flex justify-between gap-2">
                    <span>{item.name}</span>
                    <span className="font-medium">{item.percent}</span>
                  </div>
                ))}
                <div className="border-t border-gray-400 pt-1 flex justify-between font-semibold">
                  <span>Total</span>
                  <span>100%</span>
                </div>
                {syllabus.gradingNote && (
                  <p className="pt-2">{syllabus.gradingNote}</p>
                )}
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <section>
        <h2 className="mb-2 font-bold">
          VI. Course Requirements & Policies
        </h2>
        <table className="w-full border-collapse border border-gray-800">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-gray-800 p-2 text-left font-bold">
                Course Requirements
              </th>
              <th className="border border-gray-800 p-2 text-left font-bold">
                Course Policies
              </th>
              <th className="border border-gray-800 p-2 text-left font-bold">
                Classroom Management Policies
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-800 p-2 align-top">
                <CellList items={syllabus.courseRequirements} />
              </td>
              <td className="border border-gray-800 p-2 align-top">
                <CellList items={syllabus.coursePolicies} />
              </td>
              <td className="border border-gray-800 p-2 align-top">
                <CellList items={syllabus.classroomManagementPolicies} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2 className="mb-2 font-bold">VII. Grading Rubrics</h2>
        {syllabus.gradingRubricsNote ? (
          <p className="whitespace-pre-wrap">{syllabus.gradingRubricsNote}</p>
        ) : (
          <p className="text-muted-foreground italic">No rubrics note provided.</p>
        )}
      </section>

      <table className="signatures-table mt-4 w-full table-fixed border-collapse border border-gray-800">
        <colgroup>
          <col className="w-1/3" />
          <col className="w-1/3" />
          <col className="w-1/3" />
        </colgroup>
        <tbody>
          <tr>
            <td className="border border-gray-800 p-3 align-top text-center w-1/3">
              <p className="font-semibold text-left">Prepared by:</p>
              <p className="mt-8 font-medium">{syllabus.preparedByName}</p>
              <p>{syllabus.preparedByTitle}</p>
            </td>
            <td className="border border-gray-800 p-3 align-top text-center w-1/3">
              <p className="font-semibold text-left">Reviewed by:</p>
              <p className="mt-8 font-medium">{syllabus.reviewedByName}</p>
              <p>{syllabus.reviewedByTitle}</p>
            </td>
            <td className="border border-gray-800 p-3 align-top text-center w-1/3">
              <p className="font-semibold text-left">Approved by:</p>
              <p className="mt-8 font-medium">{syllabus.approvedByName}</p>
              <p>{syllabus.approvedByTitle}</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
