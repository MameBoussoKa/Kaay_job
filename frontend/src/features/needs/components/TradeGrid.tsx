import { Link } from 'react-router'
import { searchPath } from '@/app/paths'
import { trades } from '../data/trades'

export function TradeGrid() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {trades.map(({ id, name, icon: Icon }) => (
        <li key={id}>
          <Link
            to={searchPath(id)}
            className="flex h-full min-h-28 flex-col justify-between gap-4 rounded-xl bg-sun-soft p-4 font-medium transition-colors hover:bg-sun"
          >
            <Icon className="size-7 text-brand" aria-hidden />
            {name}
          </Link>
        </li>
      ))}
    </ul>
  )
}
