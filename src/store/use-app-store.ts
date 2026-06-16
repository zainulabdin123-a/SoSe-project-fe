import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

type AppStatus = 'idle' | 'loading' | 'ready' | 'error'

interface AppState {
  status: AppStatus
  errorMessage: string | null
  setStatus: (status: AppStatus) => void
  setError: (message: string) => void
  reset: () => void
}

const initialState = {
  status: 'idle' as const,
  errorMessage: null,
}

export const useAppStore = create<AppState>()(
  devtools(
    (set) => ({
      ...initialState,
      setStatus: (status) => set({ status, errorMessage: null }, false, 'app/setStatus'),
      setError: (message) =>
        set({ status: 'error', errorMessage: message }, false, 'app/setError'),
      reset: () => set(initialState, false, 'app/reset'),
    }),
    { name: 'app-store' },
  ),
)
