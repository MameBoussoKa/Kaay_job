import { List, Map } from 'lucide-react'

export type ResultsView = 'list' | 'map'

const views = [
  { id: 'list', label: 'Liste', icon: List },
  { id: 'map', label: 'Carte', icon: Map },
] as const

type ViewSwitchProps = { view: ResultsView; onChange: (view: ResultsView) => void }

/** Sur téléphone, le client voit la liste ou la carte. Sur ordinateur, il voit les deux. */
export function ViewSwitch({ view, onChange }: ViewSwitchProps) {
  return (
    <div role="group" aria-label="Affichage" className="flex rounded-lg bg-sun-soft p-1">
      {views.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={view === id}
          onClick={() => onChange(id)}
          className={`flex min-h-11 items-center gap-2 rounded-md px-4 ${
            view === id ? 'bg-sun font-medium' : 'text-muted'
          }`}
        >
          <Icon className="size-5" aria-hidden />
          {label}
        </button>
      ))}
    </div>
  )
}
