import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type PageMessageProps = {
  icon: LucideIcon
  title: string
  children: ReactNode
  action?: ReactNode
}

/** Page courte : une icône, un titre, une explication et une action possible. */
export function PageMessage({ icon: Icon, title, children, action }: PageMessageProps) {
  return (
    <section className="container-page py-12 sm:py-20">
      <span className="grid size-16 place-items-center rounded-xl bg-sun">
        <Icon className="size-8" aria-hidden />
      </span>
      <h1 className="mt-6 text-3xl sm:text-4xl">{title}</h1>
      <div className="mt-3 max-w-xl text-lg text-muted">{children}</div>
      {action && <div className="mt-8 flex flex-wrap gap-3">{action}</div>}
    </section>
  )
}
