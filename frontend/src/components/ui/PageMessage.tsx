import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { StreetIllustration } from '@/components/illustrations/StreetIllustration'

type PageMessageProps = {
  icon: LucideIcon
  title: string
  children: ReactNode
  action?: ReactNode
}

/** Page courte : une icône, un titre, une explication et une action possible. */
export function PageMessage({ icon: Icon, title, children, action }: PageMessageProps) {
  return (
    <section className="flex min-h-full flex-1 flex-col justify-between overflow-hidden bg-sun">
      <div className="container-page py-10 sm:py-16">
        <span className="grid size-16 place-items-center rounded-xl bg-white">
          <Icon className="size-8 text-brand" aria-hidden />
        </span>
        <h1 className="mt-6 text-3xl sm:text-5xl">{title}</h1>
        <div className="mt-3 max-w-xl text-lg">{children}</div>
        {action && <div className="mt-8 flex flex-wrap gap-3">{action}</div>}
      </div>
      <StreetIllustration />
    </section>
  )
}
