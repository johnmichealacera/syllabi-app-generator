'use client'

import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import type { TeachingLearningRow } from '@/lib/types'

interface TeachingPlanEditorProps {
  rows: TeachingLearningRow[]
  onRowChange: (index: number, row: Partial<TeachingLearningRow>) => void
  onAddRow: () => void
  onRemoveRow: (index: number) => void
}

function listToText(items: string[]): string {
  return items.join('\n')
}

function textToList(value: string): string[] {
  return value.split('\n').map(s => s.trimEnd())
}

export function TeachingPlanEditor({
  rows,
  onRowChange,
  onAddRow,
  onRemoveRow,
}: TeachingPlanEditorProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">Teaching & Learning Plan</Label>
        <Button type="button" variant="outline" size="sm" onClick={onAddRow}>
          <Plus className="h-4 w-4 mr-2" />
          Add row
        </Button>
      </div>

      {rows.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
          No plan rows yet. Click &quot;Add row&quot; to get started.
        </div>
      ) : (
        <div className="space-y-4">
          {rows.map((row, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Row {index + 1}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onRemoveRow(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <Label>CLOs</Label>
                  <Input
                    value={row.clos}
                    onChange={e => onRowChange(index, { clos: e.target.value })}
                    placeholder="CLO 1 or -"
                  />
                </div>
                <div>
                  <Label>Allocation Time / Week(s)</Label>
                  <Textarea
                    value={row.allocation}
                    onChange={e => onRowChange(index, { allocation: e.target.value })}
                    placeholder={'(11 hours)\nWeeks 1-4'}
                    rows={2}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <Label>LILOs (one per line)</Label>
                  <Textarea
                    value={listToText(row.lilos)}
                    onChange={e =>
                      onRowChange(index, { lilos: textToList(e.target.value) })
                    }
                    rows={4}
                  />
                </div>
                <div>
                  <Label>Topics (one per line)</Label>
                  <Textarea
                    value={listToText(row.topics)}
                    onChange={e =>
                      onRowChange(index, { topics: textToList(e.target.value) })
                    }
                    rows={4}
                  />
                </div>
                <div>
                  <Label>TLAs (one per line)</Label>
                  <Textarea
                    value={listToText(row.tlas)}
                    onChange={e =>
                      onRowChange(index, { tlas: textToList(e.target.value) })
                    }
                    rows={4}
                  />
                </div>
                <div>
                  <Label>Assessment Tasks (one per line)</Label>
                  <Textarea
                    value={listToText(row.assessmentTasks)}
                    onChange={e =>
                      onRowChange(index, {
                        assessmentTasks: textToList(e.target.value),
                      })
                    }
                    rows={4}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label>Instructional & Technological Resources (one per line)</Label>
                  <Textarea
                    value={listToText(row.resources)}
                    onChange={e =>
                      onRowChange(index, { resources: textToList(e.target.value) })
                    }
                    rows={3}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
