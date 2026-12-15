import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Faculty, Syllabus, SyllabusTemplate } from './types'
import { builtInTemplates } from './templates'

interface TemplateStore {
  savedTemplates: SyllabusTemplate[]
  saveTemplate: (input: {
    name: string
    faculty: Faculty
    description: string
    syllabus: Syllabus
    id?: string
  }) => string
  deleteTemplate: (id: string) => void
  getAllTemplates: () => SyllabusTemplate[]
  getTemplateById: (id: string) => SyllabusTemplate | undefined
}

export const useTemplateStore = create<TemplateStore>()(
  persist(
    (set, get) => ({
      savedTemplates: [],

      saveTemplate: ({ name, faculty, description, syllabus, id }) => {
        const templateId = id ?? `saved-${Date.now()}`
        const next: SyllabusTemplate = {
          id: templateId,
          name: name.trim() || 'Untitled syllabus template',
          faculty,
          description: description.trim(),
          builtIn: false,
          syllabus: structuredClone(syllabus),
          updatedAt: new Date().toISOString().slice(0, 10),
        }

        set(state => {
          const others = state.savedTemplates.filter(t => t.id !== templateId)
          return { savedTemplates: [next, ...others] }
        })

        return templateId
      },

      deleteTemplate: id =>
        set(state => ({
          savedTemplates: state.savedTemplates.filter(t => t.id !== id),
        })),

      getAllTemplates: () => [...builtInTemplates, ...get().savedTemplates],

      getTemplateById: id => {
        return (
          builtInTemplates.find(t => t.id === id) ??
          get().savedTemplates.find(t => t.id === id)
        )
      },
    }),
    {
      name: 'bgfc-syllabus-templates',
      version: 1,
    }
  )
)
