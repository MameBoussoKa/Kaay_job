import { LocateFixed } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { districts, findDistrictById } from '../data/districts'
import type { useClientPlace } from '../hooks/useClientPlace'

export function PlacePicker({
  place,
  status,
  chooseDistrict,
  locate,
}: ReturnType<typeof useClientPlace>) {
  const districtId = findDistrictById(place?.id ?? null)?.id ?? ''

  return (
    <div>
      <label htmlFor="district" className="mb-2 block font-medium">
        Où êtes-vous ?
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <select
          id="district"
          value={districtId}
          onChange={(event) => chooseDistrict(event.target.value)}
          className="min-h-12 rounded-lg border-2 border-ink bg-white px-3 sm:w-72"
        >
          <option value="" disabled>
            {place && !districtId ? 'Ma position' : 'Choisir mon quartier'}
          </option>
          {districts.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <Button variant="secondary" onClick={locate} disabled={status === 'locating'}>
          <LocateFixed className="size-5" aria-hidden />
          {status === 'locating' ? 'Recherche en cours…' : 'Utiliser ma position'}
        </Button>
      </div>
      <p role="status" className="mt-2 empty:hidden">
        {status === 'failed' && 'Position introuvable. Choisissez votre quartier.'}
      </p>
    </div>
  )
}
