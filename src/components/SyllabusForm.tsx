'use client'

import React from 'react'
import { useSyllabusStore } from '@/lib/store'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { ArrayField } from '@/components/ArrayField'
import { TeachingPlanEditor } from '@/components/TeachingPlanEditor'
import { MatrixEditor } from '@/components/MatrixEditor'
import { GradingBreakdown } from '@/components/GradingBreakdown'

export function SyllabusForm() {
  const {
    syllabus,
    updateField,
    updateArrayField,
    addArrayItem,
    removeArrayItem,
    updateTeachingRow,
    addTeachingRow,
    removeTeachingRow,
    setMatrixCell,
  } = useSyllabusStore()

  return (
    <div className="p-6 space-y-6">
      <Accordion
        type="multiple"
        defaultValue={['course-info', 'learning-outcomes', 'teaching-plan']}
        className="space-y-4"
      >
        <AccordionItem value="course-info">
          <AccordionTrigger>Course Information</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="course-code">Course Code *</Label>
                <Input
                  id="course-code"
                  value={syllabus.courseCode}
                  onChange={e => updateField('courseCode', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="course-title">Course Title *</Label>
                <Input
                  id="course-title"
                  value={syllabus.courseTitle}
                  onChange={e => updateField('courseTitle', e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="program-name">Program *</Label>
                <Input
                  id="program-name"
                  value={syllabus.programName}
                  onChange={e => updateField('programName', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="instructor">Instructor’s Name *</Label>
                <Input
                  id="instructor"
                  value={syllabus.instructorName}
                  onChange={e => updateField('instructorName', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="credit-units">Credit Units *</Label>
                <Input
                  id="credit-units"
                  value={syllabus.creditUnits}
                  onChange={e => updateField('creditUnits', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="contact-no">Contact No.</Label>
                <Input
                  id="contact-no"
                  value={syllabus.contactNo}
                  onChange={e => updateField('contactNo', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  value={syllabus.emailAddress}
                  onChange={e => updateField('emailAddress', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="prerequisite">Pre-requisites</Label>
                <Input
                  id="prerequisite"
                  value={syllabus.prerequisite}
                  onChange={e => updateField('prerequisite', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="term-ay">Term / Academic Year *</Label>
                <Input
                  id="term-ay"
                  value={syllabus.termAcademicYear}
                  onChange={e => updateField('termAcademicYear', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="hours">No. of Hours per Week *</Label>
                <Input
                  id="hours"
                  value={syllabus.hoursPerWeek}
                  onChange={e => updateField('hoursPerWeek', e.target.value)}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="course-description">Course Description</Label>
              <Textarea
                id="course-description"
                value={syllabus.courseDescription}
                onChange={e => updateField('courseDescription', e.target.value)}
                rows={4}
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="bgfc-vmo">
          <AccordionTrigger>I. BGFC Vision, Mission & Objectives</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div>
              <Label htmlFor="vision">Vision *</Label>
              <Textarea
                id="vision"
                value={syllabus.visionText}
                onChange={e => updateField('visionText', e.target.value)}
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="mission-intro">Mission intro</Label>
              <Input
                id="mission-intro"
                value={syllabus.missionIntro}
                onChange={e => updateField('missionIntro', e.target.value)}
              />
            </div>
            <ArrayField
              label="Mission bullets"
              items={syllabus.missionBullets}
              onItemChange={(index, value) =>
                updateArrayField('missionBullets', index, value)
              }
              onAddItem={() => addArrayItem('missionBullets', '')}
              onRemoveItem={index => removeArrayItem('missionBullets', index)}
              required
            />
            <ArrayField
              label="General Objectives"
              items={syllabus.institutionObjectives}
              onItemChange={(index, value) =>
                updateArrayField('institutionObjectives', index, value)
              }
              onAddItem={() => addArrayItem('institutionObjectives', '')}
              onRemoveItem={index =>
                removeArrayItem('institutionObjectives', index)
              }
              multiline
              required
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="program-vmg">
          <AccordionTrigger>II. Program Vision, Mission & Goals</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div>
              <Label htmlFor="program-vision">Program Vision *</Label>
              <Textarea
                id="program-vision"
                value={syllabus.programVision}
                onChange={e => updateField('programVision', e.target.value)}
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="program-mission">Program Mission *</Label>
              <Textarea
                id="program-mission"
                value={syllabus.programMission}
                onChange={e => updateField('programMission', e.target.value)}
                rows={3}
              />
            </div>
            <ArrayField
              label="Program Goals"
              items={syllabus.programGoals}
              onItemChange={(index, value) =>
                updateArrayField('programGoals', index, value)
              }
              onAddItem={() => addArrayItem('programGoals', '')}
              onRemoveItem={index => removeArrayItem('programGoals', index)}
              multiline
              required
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="learning-outcomes">
          <AccordionTrigger>III–IV. Learning Outcomes & Matrix</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <ArrayField
              label="PILOs"
              items={syllabus.pilos}
              onItemChange={(index, value) =>
                updateArrayField('pilos', index, value)
              }
              onAddItem={() =>
                addArrayItem('pilos', `PILO ${syllabus.pilos.length + 1} - `)
              }
              onRemoveItem={index => removeArrayItem('pilos', index)}
              multiline
              required
            />
            <ArrayField
              label="CLOs"
              items={syllabus.clos}
              onItemChange={(index, value) =>
                updateArrayField('clos', index, value)
              }
              onAddItem={() =>
                addArrayItem('clos', `CLO${syllabus.clos.length + 1} - `)
              }
              onRemoveItem={index => removeArrayItem('clos', index)}
              multiline
              required
            />
            <MatrixEditor
              pilos={syllabus.pilos}
              clos={syllabus.clos}
              matrix={syllabus.piloCloMatrix}
              onToggle={setMatrixCell}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="teaching-plan">
          <AccordionTrigger>V. Teaching & Learning Plan</AccordionTrigger>
          <AccordionContent>
            <TeachingPlanEditor
              rows={syllabus.teachingLearningPlan}
              onRowChange={updateTeachingRow}
              onAddRow={addTeachingRow}
              onRemoveRow={removeTeachingRow}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="references-grading">
          <AccordionTrigger>References & Grading System</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div>
              <Label htmlFor="references-filter">Year Filter (optional)</Label>
              <Input
                id="references-filter"
                value={syllabus.referencesYearFilter}
                onChange={e =>
                  updateField('referencesYearFilter', e.target.value)
                }
                placeholder="2021+ or 2020-2023"
              />
            </div>
            <ArrayField
              label="References"
              items={syllabus.referencesList}
              onItemChange={(index, value) =>
                updateArrayField('referencesList', index, value)
              }
              onAddItem={() => addArrayItem('referencesList', '')}
              onRemoveItem={index => removeArrayItem('referencesList', index)}
              multiline
              required
            />
            <ArrayField
              label="Websites"
              items={syllabus.websites}
              onItemChange={(index, value) =>
                updateArrayField('websites', index, value)
              }
              onAddItem={() => addArrayItem('websites', '')}
              onRemoveItem={index => removeArrayItem('websites', index)}
              placeholder="https://"
            />
            <GradingBreakdown
              label="Grading Components"
              items={syllabus.gradingComponents}
              showNote
              onChange={items => updateField('gradingComponents', items)}
            />
            <GradingBreakdown
              label="Term Grade Weights"
              items={syllabus.termGradeWeights}
              onChange={items => updateField('termGradeWeights', items)}
            />
            <div>
              <Label htmlFor="grading-note">Grading note</Label>
              <Input
                id="grading-note"
                value={syllabus.gradingNote}
                onChange={e => updateField('gradingNote', e.target.value)}
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="policies">
          <AccordionTrigger>VI–VII. Policies & Rubrics</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <ArrayField
              label="Course Requirements"
              items={syllabus.courseRequirements}
              onItemChange={(index, value) =>
                updateArrayField('courseRequirements', index, value)
              }
              onAddItem={() => addArrayItem('courseRequirements', '')}
              onRemoveItem={index =>
                removeArrayItem('courseRequirements', index)
              }
              multiline
              required
            />
            <ArrayField
              label="Course Policies"
              items={syllabus.coursePolicies}
              onItemChange={(index, value) =>
                updateArrayField('coursePolicies', index, value)
              }
              onAddItem={() => addArrayItem('coursePolicies', '')}
              onRemoveItem={index => removeArrayItem('coursePolicies', index)}
              multiline
              required
            />
            <ArrayField
              label="Classroom Management Policies"
              items={syllabus.classroomManagementPolicies}
              onItemChange={(index, value) =>
                updateArrayField('classroomManagementPolicies', index, value)
              }
              onAddItem={() => addArrayItem('classroomManagementPolicies', '')}
              onRemoveItem={index =>
                removeArrayItem('classroomManagementPolicies', index)
              }
              multiline
              required
            />
            <div>
              <Label htmlFor="rubrics-note">VII. Grading Rubrics (optional note)</Label>
              <Textarea
                id="rubrics-note"
                value={syllabus.gradingRubricsNote}
                onChange={e => updateField('gradingRubricsNote', e.target.value)}
                rows={3}
                placeholder="Leave blank if rubrics are attached separately"
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="signatures">
          <AccordionTrigger>Signatures</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Prepared By Name *</Label>
                <Input
                  value={syllabus.preparedByName}
                  onChange={e => updateField('preparedByName', e.target.value)}
                />
              </div>
              <div>
                <Label>Prepared By Title *</Label>
                <Input
                  value={syllabus.preparedByTitle}
                  onChange={e => updateField('preparedByTitle', e.target.value)}
                />
              </div>
              <div>
                <Label>Reviewed By Name *</Label>
                <Input
                  value={syllabus.reviewedByName}
                  onChange={e => updateField('reviewedByName', e.target.value)}
                />
              </div>
              <div>
                <Label>Reviewed By Title *</Label>
                <Input
                  value={syllabus.reviewedByTitle}
                  onChange={e => updateField('reviewedByTitle', e.target.value)}
                />
              </div>
              <div>
                <Label>Approved By Name *</Label>
                <Input
                  value={syllabus.approvedByName}
                  onChange={e => updateField('approvedByName', e.target.value)}
                />
              </div>
              <div>
                <Label>Approved By Title *</Label>
                <Input
                  value={syllabus.approvedByTitle}
                  onChange={e => updateField('approvedByTitle', e.target.value)}
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
