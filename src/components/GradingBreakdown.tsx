'use client'

import React from 'react'
import { Plus, Trash2, AlertCircle, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { GradingItem } from '@/lib/types'
import { validateAssessmentTotal } from '@/lib/validation'

interface GradingBreakdownProps {
  label: string
  items: GradingItem[]
  onChange: (items: GradingItem[]) => void
  showNote?: boolean
}

export function GradingBreakdown({
  label,
  items,
  onChange,
  showNote = false,
}: GradingBreakdownProps) {
  const validation = validateAssessmentTotal(items)

  const updateItem = (index: number, patch: Partial<GradingItem>) => {
    const next = items.map((item, i) => (i === index ? { ...item, ...patch } : item))
    onChange(next)
  }

  const addItem = () => {
    onChange([...items, { name: '', percent: '', note: showNote ? '' : undefined }])
  }

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">
          {label} <span className="text-red-500">*</span>
        </Label>
        <div className="flex items-center gap-2">
          {validation.isValid ? (
            <div className="flex items-center gap-1 text-green-600 text-sm">
              <CheckCircle className="h-4 w-4" />
              Total: {validation.total}%
            </div>
          ) : (
            <div className="flex items-center gap-1 text-amber-600 text-sm">
              <AlertCircle className="h-4 w-4" />
              Total: {validation.total}%
              {validation.remaining > 0 && ` (Need +${validation.remaining}%)`}
              {validation.remaining < 0 &&
                ` (Over by ${Math.abs(validation.remaining)}%)`}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex flex-wrap gap-2">
            <Input
              value={item.name}
              onChange={e => updateItem(index, { name: e.target.value })}
              placeholder="Item name"
              className="flex-1 min-w-[140px]"
            />
            <Input
              value={item.percent}
              onChange={e => updateItem(index, { percent: e.target.value })}
              placeholder="20%"
              className="w-24"
            />
            {showNote && (
              <Input
                value={item.note ?? ''}
                onChange={e => updateItem(index, { note: e.target.value })}
                placeholder="Optional note"
                className="flex-1 min-w-[140px]"
              />
            )}
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => removeItem(index)}
              className="shrink-0"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <Button type="button" variant="outline" onClick={addItem} className="w-full">
        <Plus className="h-4 w-4 mr-2" />
        Add item
      </Button>
    </div>
  )
}
