'use client'

import React from 'react'
import Link from 'next/link'
import { useSyllabusStore } from '@/lib/store'
import { Toolbar } from '@/components/Toolbar'
import { SyllabusPreview } from '@/components/SyllabusPreview'
import { SyllabusForm } from '@/components/SyllabusForm'

export default function EditorPage() {
  const { syllabus, resetToDefaults, clearSyllabus } = useSyllabusStore()

  return (
    <div className="h-screen flex flex-col main-page-container">
      <div className="bg-primary text-primary-foreground">
        <div className="px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              e-Library Syllabi Management System for BGFC
            </h1>
            <p className="text-sm opacity-90">
              Edit syllabus details and export in the BGFC college format
            </p>
          </div>
          <Link
            href="/"
            className="shrink-0 rounded-md border border-primary-foreground/30 px-3 py-1.5 text-sm hover:bg-primary-foreground/10"
          >
            ← Templates
          </Link>
        </div>
      </div>

      <Toolbar
        syllabus={syllabus}
        onReset={resetToDefaults}
        onClear={clearSyllabus}
      />

      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/2 border-r flex flex-col">
          <div className="flex-1 overflow-auto">
            <SyllabusForm />
          </div>
        </div>
        <div className="w-1/2 flex flex-col">
          <SyllabusPreview syllabus={syllabus} />
        </div>
      </div>
    </div>
  )
}
