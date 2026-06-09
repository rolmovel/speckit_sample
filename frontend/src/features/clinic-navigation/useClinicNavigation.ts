import { useCallback, useEffect, useState } from 'react'
import type { NavigationSectionId } from './types'

export function useClinicNavigation() {
  const [activeSectionId, setActiveSectionId] = useState<NavigationSectionId>('dashboard')
  const [isCompactNavigationOpen, setIsCompactNavigationOpen] = useState(false)

  const selectSection = useCallback((sectionId: NavigationSectionId) => {
    setActiveSectionId(sectionId)
    setIsCompactNavigationOpen(false)
  }, [])

  const openCompactNavigation = useCallback(() => {
    setIsCompactNavigationOpen(true)
  }, [])

  const closeCompactNavigation = useCallback(() => {
    setIsCompactNavigationOpen(false)
  }, [])

  const toggleCompactNavigation = useCallback(() => {
    setIsCompactNavigationOpen((current) => !current)
  }, [])

  useEffect(() => {
    if (!isCompactNavigationOpen) {
      return undefined
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCompactNavigationOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isCompactNavigationOpen])

  return {
    activeSectionId,
    isCompactNavigationOpen,
    selectSection,
    openCompactNavigation,
    closeCompactNavigation,
    toggleCompactNavigation,
  }
}
