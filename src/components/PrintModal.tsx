'use client'

import React from 'react'
import { createPortal } from 'react-dom'
import type { Syllabus } from '@/lib/types'
import { SyllabusDocument } from './SyllabusDocument'
import { SyllabusFormHeader } from './SyllabusFormHeader'
import { ProprietaryFooter } from './ProprietaryFooter'

interface PrintModalProps {
  syllabus: Syllabus
  isOpen: boolean
  onClose: () => void
}

export function PrintModal({ syllabus, isOpen, onClose }: PrintModalProps) {
  if (!isOpen) return null

  const handlePrint = () => {
    window.print()
  }

  const printSheet =
    typeof document !== 'undefined'
      ? createPortal(
          <div id="syllabus-print-sheet" className="print-root">
            {/*
              thead/tfoot repeat on every printed page and reserve layout space,
              so body text is never covered (unlike position:fixed chrome).
            */}
            <table className="print-sheet">
              <thead className="print-sheet-head">
                <tr>
                  <td className="print-sheet-head-cell">
                    <SyllabusFormHeader pagesLabel="_ of 9" />
                  </td>
                </tr>
              </thead>
              <tbody className="print-sheet-body">
                <tr>
                  <td className="print-sheet-body-cell">
                    <SyllabusDocument
                      syllabus={syllabus}
                      showFormHeader={false}
                    />
                  </td>
                </tr>
              </tbody>
              <tfoot className="print-sheet-foot">
                <tr>
                  <td className="print-sheet-foot-cell">
                    <ProprietaryFooter />
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>,
          document.body
        )
      : null

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 print:hidden"
        onClick={onClose}
      >
        <div
          className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg bg-white shadow-xl"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b bg-gray-50 p-4">
            <h2 className="text-lg font-semibold">Print Syllabus</h2>
            <div className="flex gap-2">
              <button
                onClick={handlePrint}
                className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Print
              </button>
              <button
                onClick={onClose}
                className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium hover:bg-accent"
              >
                Close
              </button>
            </div>
          </div>

          <div className="overflow-auto p-6">
            <p className="mb-4 text-sm text-muted-foreground">
              On-screen preview. Use Print to open the browser print dialog —
              all pages will be included.
            </p>
            <SyllabusDocument syllabus={syllabus} />
          </div>
        </div>
      </div>

      {printSheet}
    </>
  )
}
