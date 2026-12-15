import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Syllabus, TeachingLearningRow } from './types'
import {
  buildEmptyMatrix,
  createEmptySyllabus,
  defaultSyllabus,
  emptyTeachingRow,
} from './defaults'

function cloneSyllabus(syllabus: Syllabus): Syllabus {
  return structuredClone(syllabus)
}

interface SyllabusStore {
  syllabus: Syllabus
  /** Snapshot restored by Reset (the template/blank the user opened). */
  baselineSyllabus: Syllabus
  setSyllabus: (syllabus: Partial<Syllabus>) => void
  updateField: <K extends keyof Syllabus>(field: K, value: Syllabus[K]) => void
  updateArrayField: <K extends keyof Syllabus>(
    field: K,
    index: number,
    value: Syllabus[K] extends Array<infer T> ? T : never
  ) => void
  addArrayItem: <K extends keyof Syllabus>(
    field: K,
    value: Syllabus[K] extends Array<infer T> ? T : never
  ) => void
  removeArrayItem: <K extends keyof Syllabus>(field: K, index: number) => void
  updateTeachingRow: (
    index: number,
    row: Partial<TeachingLearningRow>
  ) => void
  addTeachingRow: () => void
  removeTeachingRow: (index: number) => void
  setMatrixCell: (piloIndex: number, cloIndex: number, value: boolean) => void
  syncMatrixSize: () => void
  /** Replace the working syllabus and remember it as the Reset baseline. */
  loadSyllabus: (syllabus: Syllabus) => void
  /** Restore the template/blank the user opened (does not wipe the baseline). */
  resetToDefaults: () => void
  /** Wipe all form fields; baseline stays so Restore Template still works. */
  clearSyllabus: () => void
  importFromJSON: (data: Partial<Syllabus>) => void
}

function resizeMatrix(
  matrix: boolean[][],
  piloCount: number,
  cloCount: number
): boolean[][] {
  const next = buildEmptyMatrix(piloCount, cloCount)
  for (let r = 0; r < piloCount; r++) {
    for (let c = 0; c < cloCount; c++) {
      next[r][c] = Boolean(matrix[r]?.[c])
    }
  }
  return next
}

export const useSyllabusStore = create<SyllabusStore>()(
  persist(
    set => ({
      syllabus: cloneSyllabus(defaultSyllabus),
      baselineSyllabus: cloneSyllabus(defaultSyllabus),

      setSyllabus: syllabus =>
        set(state => ({
          syllabus: { ...state.syllabus, ...syllabus },
        })),

      loadSyllabus: syllabus => {
        const next = cloneSyllabus(syllabus)
        set({
          syllabus: next,
          baselineSyllabus: cloneSyllabus(next),
        })
      },

      updateField: (field, value) =>
        set(state => {
          const syllabus = { ...state.syllabus, [field]: value }
          if (field === 'pilos' || field === 'clos') {
            syllabus.piloCloMatrix = resizeMatrix(
              syllabus.piloCloMatrix,
              syllabus.pilos.length,
              syllabus.clos.length
            )
          }
          return { syllabus }
        }),

      updateArrayField: (field, index, value) =>
        set(state => {
          const array = [...(state.syllabus[field] as Array<unknown>)]
          array[index] = value
          const syllabus = { ...state.syllabus, [field]: array } as Syllabus
          if (field === 'pilos' || field === 'clos') {
            syllabus.piloCloMatrix = resizeMatrix(
              syllabus.piloCloMatrix,
              syllabus.pilos.length,
              syllabus.clos.length
            )
          }
          return { syllabus }
        }),

      addArrayItem: (field, value) =>
        set(state => {
          const syllabus = {
            ...state.syllabus,
            [field]: [...(state.syllabus[field] as Array<unknown>), value],
          } as Syllabus
          if (field === 'pilos' || field === 'clos') {
            syllabus.piloCloMatrix = resizeMatrix(
              syllabus.piloCloMatrix,
              syllabus.pilos.length,
              syllabus.clos.length
            )
          }
          return { syllabus }
        }),

      removeArrayItem: (field, index) =>
        set(state => {
          const array = [...(state.syllabus[field] as Array<unknown>)]
          array.splice(index, 1)
          const syllabus = { ...state.syllabus, [field]: array } as Syllabus
          if (field === 'pilos' || field === 'clos') {
            syllabus.piloCloMatrix = resizeMatrix(
              syllabus.piloCloMatrix,
              syllabus.pilos.length,
              syllabus.clos.length
            )
          }
          return { syllabus }
        }),

      updateTeachingRow: (index, row) =>
        set(state => {
          const plan = [...state.syllabus.teachingLearningPlan]
          plan[index] = { ...plan[index], ...row }
          return {
            syllabus: { ...state.syllabus, teachingLearningPlan: plan },
          }
        }),

      addTeachingRow: () =>
        set(state => ({
          syllabus: {
            ...state.syllabus,
            teachingLearningPlan: [
              ...state.syllabus.teachingLearningPlan,
              emptyTeachingRow(),
            ],
          },
        })),

      removeTeachingRow: index =>
        set(state => {
          const plan = [...state.syllabus.teachingLearningPlan]
          plan.splice(index, 1)
          return {
            syllabus: { ...state.syllabus, teachingLearningPlan: plan },
          }
        }),

      setMatrixCell: (piloIndex, cloIndex, value) =>
        set(state => {
          const matrix = state.syllabus.piloCloMatrix.map(row => [...row])
          if (!matrix[piloIndex]) return state
          matrix[piloIndex][cloIndex] = value
          return {
            syllabus: { ...state.syllabus, piloCloMatrix: matrix },
          }
        }),

      syncMatrixSize: () =>
        set(state => ({
          syllabus: {
            ...state.syllabus,
            piloCloMatrix: resizeMatrix(
              state.syllabus.piloCloMatrix,
              state.syllabus.pilos.length,
              state.syllabus.clos.length
            ),
          },
        })),

      resetToDefaults: () =>
        set(state => ({
          syllabus: cloneSyllabus(state.baselineSyllabus),
        })),

      clearSyllabus: () =>
        set({
          syllabus: createEmptySyllabus(),
        }),

      importFromJSON: data =>
        set(state => {
          const merged = {
            ...cloneSyllabus(state.syllabus),
            ...structuredClone(data),
          } as Syllabus
          merged.piloCloMatrix = resizeMatrix(
            merged.piloCloMatrix ?? [],
            merged.pilos.length,
            merged.clos.length
          )
          const next = cloneSyllabus(merged)
          return {
            syllabus: next,
            baselineSyllabus: cloneSyllabus(next),
          }
        }),
    }),
    {
      name: 'bgfc-syllabus-storage',
      version: 8,
      migrate: () => {
        const syllabus = cloneSyllabus(defaultSyllabus)
        return { syllabus, baselineSyllabus: cloneSyllabus(syllabus) }
      },
    }
  )
)
