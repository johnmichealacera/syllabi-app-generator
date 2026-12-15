'use client'

import React, { useState } from 'react'
import {
  Copy,
  Eraser,
  FileDown,
  FileText,
  RotateCcw,
  Save,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import type { Syllabus } from '@/lib/types'
import { exportToClipboard, exportToDocx, exportToPDF } from '@/lib/export'
import { SaveTemplateDialog } from '@/components/SaveTemplateDialog'

interface ToolbarProps {
  syllabus: Syllabus
  onReset: () => void
  onClear: () => void
}

export function Toolbar({ syllabus, onReset, onClear }: ToolbarProps) {
  const { toast } = useToast()
  const [saveOpen, setSaveOpen] = useState(false)

  const handleCopy = async () => {
    try {
      await exportToClipboard(syllabus)
      toast({
        title: 'Copied!',
        description: 'Syllabus copied to clipboard',
      })
    } catch {
      toast({
        title: 'Copy failed',
        description: 'Failed to copy to clipboard',
        variant: 'destructive',
      })
    }
  }

  const handleExportPDF = () => {
    try {
      exportToPDF()
      toast({
        title: 'Printing...',
        description: 'Print dialog opened for PDF export',
      })
    } catch {
      toast({
        title: 'Export failed',
        description: 'Failed to open print dialog',
        variant: 'destructive',
      })
    }
  }

  const handleExportDocx = async () => {
    try {
      await exportToDocx(syllabus)
      toast({
        title: 'Export successful!',
        description: 'DOCX file downloaded',
      })
    } catch {
      toast({
        title: 'Export failed',
        description: 'Failed to export DOCX file',
        variant: 'destructive',
      })
    }
  }

  const handleRestoreTemplate = () => {
    if (
      confirm(
        'Restore this form to the original template you opened?\n\nAny edits you made will be discarded, but the template content will come back.'
      )
    ) {
      onReset()
      toast({
        title: 'Template restored',
        description: 'Form fields match the template you opened again.',
      })
    }
  }

  const handleClear = () => {
    if (
      confirm(
        'Are you sure you want to clear all syllabus details already entered in this form?\n\nThis will wipe every field. You can still use “Restore Template” afterward to bring the original template back.'
      )
    ) {
      onClear()
      toast({
        title: 'Form cleared',
        description: 'All syllabus details were removed from the form.',
      })
    }
  }

  return (
    <>
      <div className="flex flex-wrap gap-2 p-4 bg-background border-b sticky top-0 z-10">
        <Button onClick={handleCopy} variant="outline" size="sm">
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>

        <Button onClick={handleExportPDF} variant="outline" size="sm">
          <FileText className="h-4 w-4 mr-2" />
          Export PDF
        </Button>

        <Button onClick={handleExportDocx} variant="outline" size="sm">
          <FileDown className="h-4 w-4 mr-2" />
          Export DOCX
        </Button>

        <div className="h-6 border-l border-border mx-1" />

        <Button onClick={() => setSaveOpen(true)} variant="outline" size="sm">
          <Save className="h-4 w-4 mr-2" />
          Save Template
        </Button>

        <Button onClick={handleRestoreTemplate} variant="outline" size="sm">
          <RotateCcw className="h-4 w-4 mr-2" />
          Restore Template
        </Button>

        <Button onClick={handleClear} variant="outline" size="sm">
          <Eraser className="h-4 w-4 mr-2" />
          Clear Form
        </Button>
      </div>

      <SaveTemplateDialog
        syllabus={syllabus}
        open={saveOpen}
        onClose={() => setSaveOpen(false)}
        onSaved={name =>
          toast({
            title: 'Template saved',
            description: `"${name}" is now on the homepage.`,
          })
        }
      />
    </>
  )
}
