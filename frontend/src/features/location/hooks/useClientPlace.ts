import { useState } from 'react'
import { findDistrictById } from '../data/districts'
import type { Place } from '../types'

const STORAGE_KEY = 'kaayjob.quartier'

function readSavedDistrict() {
  try {
    return findDistrictById(localStorage.getItem(STORAGE_KEY))
  } catch {
    return undefined
  }
}

function saveDistrict(id: string) {
  try {
    localStorage.setItem(STORAGE_KEY, id)
  } catch {
    // Stockage indisponible : le quartier sera simplement redemandé.
  }
}

type LocatingStatus = 'idle' | 'locating' | 'failed'

/** Lieu du client. Le quartier est mémorisé sur l'appareil, la position GPS jamais. */
export function useClientPlace() {
  const [place, setPlace] = useState<Place | undefined>(readSavedDistrict)
  const [status, setStatus] = useState<LocatingStatus>('idle')

  function chooseDistrict(id: string) {
    setPlace(findDistrictById(id))
    setStatus('idle')
    saveDistrict(id)
  }

  function locate() {
    if (!navigator.geolocation) {
      setStatus('failed')
      return
    }
    setStatus('locating')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPlace({
          id: 'position',
          name: 'votre position',
          lat: coords.latitude,
          lng: coords.longitude,
        })
        setStatus('idle')
      },
      () => setStatus('failed'),
      { timeout: 10_000, maximumAge: 60_000 },
    )
  }

  return { place, status, chooseDistrict, locate }
}
