import { create } from 'zustand'

interface Project {
  id: string
  topic: string
  script: string | null
  imageUrl: string | null
  audioUrl: string | null
  srtUrl: string | null
  videoUrl: string | null
  audioDuration: number | null
  status: string
}

interface ProjectStore {
  project: Project | null
  loading: boolean
  error: string | null
  setProject: (project: Project) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  updateProject: (updates: Partial<Project>) => void
  reset: () => void
}

export const useProjectStore = create<ProjectStore>((set) => ({
  project: null,
  loading: false,
  error: null,
  setProject: (project) => set({ project }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  updateProject: (updates) =>
    set((state) => ({
      project: state.project ? { ...state.project, ...updates } : null,
    })),
  reset: () => set({ project: null, loading: false, error: null }),
}))
