'use client'

import React, { useEffect, useState } from 'react'
import type { Syllabus } from '@/lib/types'
import { PRINT_SYLLABUS_EVENT } from '@/lib/export'
import { SyllabusDocument } from './SyllabusDocument'
import { PrintModal } from './PrintModal'

interface SyllabusPreviewProps {
  syllabus: Syllabus
}

export function SyllabusPreview({ syllabus }: SyllabusPreviewProps) {
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false)

  useEffect(() => {
    const openAndPrint = () => {
      setIsPrintModalOpen(true)
      window.setTimeout(() => window.print(), 250)
    }
    window.addEventListener(PRINT_SYLLABUS_EVENT, openAndPrint)
    return () => window.removeEventListener(PRINT_SYLLABUS_EVENT, openAndPrint)
  }, [])

  return (
    <div className="h-full flex flex-col">
      <div className="bg-muted/50 px-4 py-2 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Live Preview</h2>
            <p className="text-sm text-muted-foreground">
              PF 101 college syllabus format
            </p>
          </div>
          <button
            onClick={() => setIsPrintModalOpen(true)}
            className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3"
          >
            Print Syllabus
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div id="syllabus-preview" className="print-container p-6">
          <SyllabusDocument syllabus={syllabus} />
        </div>
      </div>

      <PrintModal
        syllabus={syllabus}
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
      />
    </div>
  )
}
