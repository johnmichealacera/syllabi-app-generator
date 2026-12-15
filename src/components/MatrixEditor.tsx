'use client'

import React from 'react'
import { Label } from '@/components/ui/label'
import { cloShortLabel, piloShortLabel } from '@/lib/defaults'

interface MatrixEditorProps {
  pilos: string[]
  clos: string[]
  matrix: boolean[][]
  onToggle: (piloIndex: number, cloIndex: number, value: boolean) => void
}

export function MatrixEditor({ pilos, clos, matrix, onToggle }: MatrixEditorProps) {
  if (!pilos.length || !clos.length) {
    return (
      <p className="text-sm text-muted-foreground">
        Add PILOs and CLOs first to edit the matrix.
      </p>
    )
  }

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">PILO–CLO Matrix</Label>
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="p-2 text-left border-b">PILO</th>
              {clos.map((clo, ci) => (
                <th key={ci} className="p-2 text-center border-b min-w-[56px]">
                  {cloShortLabel(clo, ci)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pilos.map((pilo, pi) => (
              <tr key={pi} className="border-b last:border-0">
                <td className="p-2 font-medium whitespace-nowrap">
                  {piloShortLabel(pilo, pi)}
                </td>
                {clos.map((_, ci) => {
                  const checked = Boolean(matrix[pi]?.[ci])
                  return (
                    <td key={ci} className="p-2 text-center">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={e => onToggle(pi, ci, e.target.checked)}
                        aria-label={`${piloShortLabel(pilo, pi)} × ${cloShortLabel(clos[ci], ci)}`}
                        className="h-4 w-4 accent-primary"
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
