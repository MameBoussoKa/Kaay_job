import { ArrowRight } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router'
import { searchPath } from '@/app/paths'
import { Button } from '@/components/ui/Button'
import { matchTrade } from '../lib/matchTrade'

const examples = ["Fuite d'eau", 'Panne de courant', 'Cours de maths']

/** Le client écrit son problème, KaayJob trouve le métier pendant la saisie. */
export function NeedForm() {
  const [need, setNeed] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()
  const trade = matchTrade(need)
  const notFound = submitted && !trade

  function changeNeed(value: string) {
    setNeed(value)
    setSubmitted(false)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
    if (trade) navigate(searchPath(trade.id))
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-2 rounded-xl border-2 border-ink bg-white p-2 focus-within:border-brand sm:flex-row">
        <input
          id="need"
          type="text"
          value={need}
          onChange={(event) => changeNeed(event.target.value)}
          placeholder="Ex. : mon robinet fuit"
          autoComplete="off"
          enterKeyHint="search"
          aria-label="Votre besoin"
          aria-describedby="need-result"
          aria-invalid={notFound}
          className="min-h-13 min-w-0 flex-1 rounded-lg px-3 text-lg outline-none placeholder:text-muted"
        />
        <Button type="submit" className="min-h-13 text-lg">
          Trouver
          <ArrowRight className="size-5" aria-hidden />
        </Button>
      </div>

      <div className="mt-4 min-h-11">
        <p id="need-result" aria-live="polite" className="text-lg">
          {trade && (
            <span className="inline-flex min-h-11 items-center gap-2 font-medium">
              <trade.icon className="size-6" aria-hidden />
              Métier trouvé : {trade.name}
            </span>
          )}
          {notFound && 'Métier non reconnu. Choisissez-le dans la liste plus bas.'}
        </p>
        {!need && !notFound && (
          <div className="flex flex-wrap gap-2">
            {examples.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => changeNeed(example)}
                className="min-h-11 rounded-lg bg-ink/8 px-4 hover:bg-ink/15"
              >
                {example}
              </button>
            ))}
          </div>
        )}
      </div>
    </form>
  )
}
