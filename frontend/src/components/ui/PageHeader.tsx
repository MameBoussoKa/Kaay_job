import type { ReactNode } from 'react'

type PageHeaderProps = {
  title: string
  subtitle?: string
  children?: ReactNode
}

/** Bandeau jaune en haut des pages, dans le style de l'accueil. */
export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <header className="bg-sun">
      <div className="container-page py-8 sm:py-12">
        <h1 className="text-3xl sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-2 text-lg">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  )
}
