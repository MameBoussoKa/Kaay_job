import { artisanRegisterPath } from '@/app/paths'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { NeedForm } from '@/features/needs/components/NeedForm'
import { TradeGrid } from '@/features/needs/components/TradeGrid'
import { HowItWorks } from '../components/HowItWorks'
import { StreetIllustration } from '@/components/illustrations/StreetIllustration'

export function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-sun">
        <div className="container-page pt-10 pb-6 sm:pt-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl leading-[1.08] sm:text-5xl">
              De quoi <span className="whitespace-nowrap">avez-vous</span> besoin ?
            </h1>
            <p className="mt-3 mb-6 text-lg">
              Écrivez votre problème, KaayJob trouve le bon métier.
            </p>
            <NeedForm />
          </div>
        </div>
        <StreetIllustration />
      </section>

      <section className="container-page py-14 sm:py-20">
        <h2 className="mb-6 text-2xl sm:text-3xl">Ou choisissez un métier</h2>
        <TradeGrid />
      </section>

      <HowItWorks />

      <section className="bg-brand text-white">
        <div className="container-page flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl">Vous êtes artisan ?</h2>
            <p className="mt-2 text-lg">
              Recevez les demandes des clients de votre quartier.
            </p>
          </div>
          <ButtonLink to={artisanRegisterPath} variant="secondary">
            Créer mon profil
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
