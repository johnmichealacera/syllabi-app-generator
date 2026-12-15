'use client'

import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import type { Faculty, Syllabus } from '@/lib/types'
import { FACULTY_LABELS } from '@/lib/types'
import { FACULTY_ORDER } from '@/lib/templates'
import { useTemplateStore } from '@/lib/template-store'

function guessFaculty(programName: string): Faculty {
  const p = programName.toLowerCase()
  if (p.includes('educ')) return 'education'
  if (p.includes('crim')) return 'criminology'
  if (p.includes('business') || p.includes('account') || p.includes('bsba'))
    return 'business'
  return 'information-technology'
}

interface SaveTemplateDialogProps {
  syllabus: Syllabus
  open: boolean
  onClose: () => void
  onSaved: (name: string) => void
}

export function SaveTemplateDialog({
  syllabus,
  open,
  onClose,
  onSaved,
}: SaveTemplateDialogProps) {
  const saveTemplate = useTemplateStore(s => s.saveTemplate)
  const [name, setName] = useState('')
  const [faculty, setFaculty] = useState<Faculty>('information-technology')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (!open) return
    setName(
      [syllabus.courseCode, syllabus.courseTitle].filter(Boolean).join(' – ')
    )
    setFaculty(guessFaculty(syllabus.programName))
    setDescription('')
  }, [open, syllabus])

  if (!open) return null

  const handleSave = () => {
    saveTemplate({
      name:
        name.trim() ||
        `${syllabus.courseCode || 'Course'} – ${syllabus.courseTitle || 'Untitled'}`,
      faculty,
      description,
      syllabus,
    })
    onSaved(name.trim() || 'Untitled syllabus template')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg border bg-background p-5 shadow-xl"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold">Save as template</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Store this syllabus on the homepage for other faculty to reuse.
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <Label htmlFor="template-name">Template name</Label>
            <Input
              id="template-name"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Course code – title"
            />
          </div>
          <div>
            <Label htmlFor="template-faculty">Faculty</Label>
            <select
              id="template-faculty"
              value={faculty}
              onChange={e => setFaculty(e.target.value as Faculty)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              {FACULTY_ORDER.map(f => (
                <option key={f} value={f}>
                  {FACULTY_LABELS[f]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor="template-desc">Description</Label>
            <Textarea
              id="template-desc"
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={3}
              placeholder="Short note for other instructors"
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save template</Button>
        </div>
      </div>
    </div>
  )
}
