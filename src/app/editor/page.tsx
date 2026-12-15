'use client'

import React from 'react'
import { useSyllabusStore } from '@/lib/store'
import { AppHeader } from '@/components/AppHeader'
import { Toolbar } from '@/components/Toolbar'
import { SyllabusPreview } from '@/components/SyllabusPreview'
import { SyllabusForm } from '@/components/SyllabusForm'

export default function EditorPage() {
  const { syllabus, resetToDefaults, clearSyllabus } = useSyllabusStore()

  return (
    <div className="h-screen flex flex-col main-page-container">
      <AppHeader subtitle="Edit syllabus details and export in the BGFC college format" />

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
