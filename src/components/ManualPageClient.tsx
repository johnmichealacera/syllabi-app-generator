'use client'

import React, { useState } from 'react'
import { FileText } from 'lucide-react'
import { AppHeader } from '@/components/AppHeader'
import { Button } from '@/components/ui/button'
import { ManualDocument, MANUAL_TOC } from '@/components/ManualDocument'
import { ManualPrintModal } from '@/components/ManualPrintModal'

export function ManualPageClient() {
  const [printOpen, setPrintOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <AppHeader
        variant="compact"
        subtitle="Step-by-step guide for faculty and program heads"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-8 lg:grid-cols-[220px_1fr]">
        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full justify-start"
            onClick={() => setPrintOpen(true)}
          >
            <FileText className="mr-2 h-4 w-4" />
            Export PDF
          </Button>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              On this page
            </p>
            <nav className="flex flex-col gap-1.5 text-sm">
              {MANUAL_TOC.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <article className="pb-16">
          <ManualDocument showTitle={false} linkTemplates />
        </article>
      </div>

      <ManualPrintModal
        isOpen={printOpen}
        onClose={() => setPrintOpen(false)}
      />
    </div>
  )
}
