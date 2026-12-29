import { ArrowLeft, BriefcaseBusiness, Check, UserRoundX } from 'lucide-react'
import { Link, useLoaderData } from 'react-router'
import { paths, searchPath } from '@/app/paths'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageMessage } from '@/components/ui/PageMessage'
import { LazyProviderMap } from '@/features/map/components/LazyProviderMap'
import { findTradeById } from '@/features/needs/data/trades'
import { RatingSummary } from '@/features/reviews/components/RatingSummary'
import { ReviewList } from '@/features/reviews/components/ReviewList'
import { ProviderAvatar } from '../components/ProviderAvatar'
import { VerifiedBadge } from '../components/VerifiedBadge'
import type { providerLoader } from '../loaders'

export function ProviderPage() {
  const { provider } = useLoaderData<typeof providerLoader>()

  if (!provider) {
    return (
      <PageMessage
        icon={UserRoundX}
        title="Artisan introuvable"
        action={<ButtonLink to={paths.search}>Chercher un artisan</ButtonLink>}
      >
        <p>Ce profil n'existe pas ou n'est plus en ligne.</p>
      </PageMessage>
    )
  }

  const trade = findTradeById(provider.tradeId)

  return (
    <>
      <header className="bg-sun">
        <div className="container-page pt-4 pb-8 sm:pb-12">
          <Link
            to={searchPath(provider.tradeId)}
            className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
          >
            <ArrowLeft className="size-5" aria-hidden />
            {trade?.plural}
          </Link>
          <div className="mt-4 flex items-center gap-4 sm:gap-8">
            <ProviderAvatar
              name={provider.name}
              className="size-24 text-3xl sm:size-36 sm:text-5xl"
            />
            <div>
              <h1 className="text-3xl sm:text-5xl">{provider.name}</h1>
              <p className="mt-1 text-lg sm:text-xl">
                {trade?.name}, {provider.district}
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="flex min-h-10 items-center rounded-lg bg-white px-3">
              <RatingSummary rating={provider.rating} count={provider.reviews.length} />
            </span>
            {provider.verified && (
              <span className="flex min-h-10 items-center rounded-lg bg-white px-3">
                <VerifiedBadge />
              </span>
            )}
            <span className="flex min-h-10 items-center gap-1.5 rounded-lg bg-white px-3">
              <BriefcaseBusiness className="size-5" aria-hidden />
              {provider.yearsOfExperience} ans d'expérience
            </span>
          </div>
        </div>
      </header>

      <div className="container-page grid items-start gap-10 py-8 sm:py-12 lg:grid-cols-[3fr_2fr]">
        {/* Sur téléphone, la carte passe après les avis. */}
        <aside className="contents lg:order-last lg:grid lg:gap-6">
          <div className="rounded-xl bg-brand p-5 text-white sm:p-6">
            <h2 className="text-2xl">Besoin de ses services ?</h2>
            <p className="mt-1 mb-5">Envoyez votre demande, l'artisan vous répond.</p>
            <ButtonLink
              to={paths.bookings}
              variant="accent"
              className="w-full text-lg focus-visible:outline-white"
            >
              Réserver
            </ButtonLink>
          </div>
          <LazyProviderMap
            providers={[provider]}
            className="h-64 max-lg:order-last lg:h-80"
          />
        </aside>

        <div>
          <p className="text-xl">{provider.description}</p>

          <h2 className="mt-10 mb-4 text-2xl">Services</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {provider.services.map((service) => (
              <li
                key={service}
                className="flex items-center gap-3 rounded-xl bg-sun-soft p-4 font-medium"
              >
                <Check className="size-5 shrink-0 text-brand" aria-hidden />
                {service}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 mb-5 text-2xl">Avis des clients</h2>
          <ReviewList reviews={provider.reviews} />
          <p className="mt-6 text-sm text-muted">
            Artisan et avis d'exemple, en attendant les vrais profils.
          </p>
        </div>
      </div>
    </>
  )
}
