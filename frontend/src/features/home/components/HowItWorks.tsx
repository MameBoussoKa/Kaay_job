const steps = [
  { title: 'Dites votre besoin', text: 'Avec vos mots, sans chercher le bon métier.' },
  {
    title: 'Choisissez un artisan',
    text: 'Comparez les profils et les avis de votre quartier.',
  },
  { title: 'Réservez', text: 'Le travail terminé, vous donnez votre avis.' },
]

export function HowItWorks() {
  return (
    <section className="container-page pb-14 sm:pb-20">
      <h2 className="text-2xl sm:text-3xl">Comment ça marche</h2>
      <ol className="mt-6 grid gap-6 md:grid-cols-3">
        {steps.map(({ title, text }) => (
          <li key={title} className="border-t-2 border-ink pt-4">
            <h3 className="text-xl font-medium">{title}</h3>
            <p className="mt-1 text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
