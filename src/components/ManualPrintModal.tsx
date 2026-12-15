'use client'

import React from 'react'
import { createPortal } from 'react-dom'
import { ManualDocument } from './ManualDocument'

interface ManualPrintModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ManualPrintModal({ isOpen, onClose }: ManualPrintModalProps) {
  if (!isOpen) return null

  const handlePrint = () => {
    document.documentElement.classList.add('printing-manual')

    const style = document.createElement('style')
    style.id = 'manual-print-page-style'
    style.textContent = '@page { size: portrait; margin: 1.5cm; }'
    document.head.appendChild(style)

    const cleanup = () => {
      document.documentElement.classList.remove('printing-manual')
      document.getElementById('manual-print-page-style')?.remove()
      window.removeEventListener('afterprint', cleanup)
    }
    window.addEventListener('afterprint', cleanup)
    window.print()
    window.setTimeout(cleanup, 2000)
  }

  const printSheet =
    typeof document !== 'undefined'
      ? createPortal(
          <div id="manual-print-sheet" className="manual-print-root">
            <ManualDocument showTitle linkTemplates={false} />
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
          className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-white shadow-xl"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b bg-gray-50 p-4">
            <div>
              <h2 className="text-lg font-semibold">Print User Manual</h2>
              <p className="text-xs text-muted-foreground">
                Preview below, then Print → Save as PDF (portrait)
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium hover:bg-accent"
              >
                Close
              </button>
            </div>
          </div>

          <div className="overflow-auto p-6">
            <ManualDocument showTitle linkTemplates={false} />
          </div>
        </div>
      </div>

      {printSheet}
    </>
  )
}
