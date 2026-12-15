'use client'

import React, { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  BookOpen,
  Briefcase,
  GraduationCap,
  Plus,
  Scale,
  Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { useSyllabusStore } from '@/lib/store'
import { useTemplateStore } from '@/lib/template-store'
import { builtInTemplates, FACULTY_ORDER } from '@/lib/templates'
import { FACULTY_LABELS, type Faculty, type SyllabusTemplate } from '@/lib/types'
import { defaultSyllabus } from '@/lib/defaults'

const facultyIcon: Record<Faculty, React.ReactNode> = {
  'information-technology': <BookOpen className="h-5 w-5" />,
  education: <GraduationCap className="h-5 w-5" />,
  criminology: <Scale className="h-5 w-5" />,
  business: <Briefcase className="h-5 w-5" />,
}

export function HomePage() {
  const router = useRouter()
  const { toast } = useToast()
  const loadSyllabus = useSyllabusStore(s => s.loadSyllabus)
  const savedTemplates = useTemplateStore(s => s.savedTemplates)
  const deleteTemplate = useTemplateStore(s => s.deleteTemplate)
  const [facultyFilter, setFacultyFilter] = useState<Faculty | 'all'>('all')

  const builtIns = useMemo(() => {
    if (facultyFilter === 'all') return builtInTemplates
    return builtInTemplates.filter(t => t.faculty === facultyFilter)
  }, [facultyFilter])

  const saved = useMemo(() => {
    if (facultyFilter === 'all') return savedTemplates
    return savedTemplates.filter(t => t.faculty === facultyFilter)
  }, [savedTemplates, facultyFilter])

  const openTemplate = (template: SyllabusTemplate) => {
    loadSyllabus(structuredClone(template.syllabus))
    router.push(`/editor?template=${encodeURIComponent(template.id)}`)
  }

  const startBlank = () => {
    loadSyllabus({
      ...structuredClone(defaultSyllabus),
      courseCode: '',
      courseTitle: '',
      programName: '',
      instructorName: '',
      contactNo: '',
      emailAddress: '',
      prerequisite: '',
      courseDescription: '',
      preparedByName: '',
    })
    router.push('/editor')
  }

  const handleDelete = (template: SyllabusTemplate) => {
    if (!confirm(`Delete saved template "${template.name}"?`)) return
    deleteTemplate(template.id)
    toast({
      title: 'Template deleted',
      description: template.name,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <h1 className="text-3xl font-bold tracking-tight">
            e-Library Syllabi Management System for BGFC
          </h1>
          <p className="mt-2 max-w-2xl text-sm opacity-90">
            Choose a faculty syllabus template, customize it, then save your own
            template for other instructors to reuse.
          </p>
          <div className="mt-6">
            <Button
              variant="secondary"
              onClick={startBlank}
              className="bg-white text-primary hover:bg-white/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              Start blank syllabus
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-8 space-y-8">
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={facultyFilter === 'all'}
            onClick={() => setFacultyFilter('all')}
            label="All faculties"
          />
          {FACULTY_ORDER.map(faculty => (
            <FilterChip
              key={faculty}
              active={facultyFilter === faculty}
              onClick={() => setFacultyFilter(faculty)}
              label={FACULTY_LABELS[faculty]}
            />
          ))}
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Built-in templates</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {builtIns.map(template => (
              <TemplateCard
                key={template.id}
                template={template}
                onUse={() => openTemplate(template)}
              />
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Saved templates</h2>
          {saved.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border/70 bg-muted/30 p-8 text-center text-sm text-muted-foreground">
              No saved templates yet. Open a built-in template, edit it, then use
              Save Template in the editor.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map(template => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onUse={() => openTemplate(template)}
                  onDelete={() => handleDelete(template)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-background hover:bg-accent'
      }`}
    >
      {label}
    </button>
  )
}

function TemplateCard({
  template,
  onUse,
  onDelete,
}: {
  template: SyllabusTemplate
  onUse: () => void
  onDelete?: () => void
}) {
  return (
    <div className="flex flex-col rounded-lg border border-border/70 bg-card/85 p-4 shadow-lg ring-1 ring-black/5 backdrop-blur-sm dark:ring-white/10">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
          {facultyIcon[template.faculty]}
        </div>
        <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
          {FACULTY_LABELS[template.faculty]}
        </span>
      </div>
      <h3 className="font-semibold leading-snug">{template.name}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">
        {template.description || 'Custom saved syllabus template.'}
      </p>
      <p className="mt-2 text-xs text-muted-foreground">
        {template.syllabus.courseCode || 'No code'} · Updated {template.updatedAt}
      </p>
      <div className="mt-4 flex gap-2">
        <Button onClick={onUse} className="flex-1" size="sm">
          Use template
        </Button>
        {onDelete && (
          <Button onClick={onDelete} variant="outline" size="sm">
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
