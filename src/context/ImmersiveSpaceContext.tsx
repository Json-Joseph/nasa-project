import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

type ImmersiveState = {
  active: boolean
  soundOn: boolean
  slowMotion: boolean
  toggle: () => void
  setSoundOn: (v: boolean) => void
  setSlowMotion: (v: boolean) => void
}

const ImmersiveSpaceContext = createContext<ImmersiveState | null>(null)

export function ImmersiveSpaceProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [slowMotion, setSlowMotion] = useState(false)

  const toggle = useCallback(() => {
    setActive((a) => !a)
  }, [])

  const value = useMemo(
    () => ({
      active,
      soundOn,
      slowMotion,
      toggle,
      setSoundOn,
      setSlowMotion,
    }),
    [active, soundOn, slowMotion, toggle],
  )

  return <ImmersiveSpaceContext.Provider value={value}>{children}</ImmersiveSpaceContext.Provider>
}

export function useImmersiveSpace() {
  const ctx = useContext(ImmersiveSpaceContext)
  if (!ctx) throw new Error('useImmersiveSpace must be used within ImmersiveSpaceProvider')
  return ctx
}
