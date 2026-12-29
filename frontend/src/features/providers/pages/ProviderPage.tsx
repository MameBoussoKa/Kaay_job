import { ArrowLeft, BriefcaseBusiness, Check, MapPin, UserRoundX } from 'lucide-react'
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
    <div className="container-page py-6 sm:py-10">
      <Link
        to={searchPath(provider.tradeId)}
        className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-5" aria-hidden />
        {trade?.plural}
      </Link>

      <div className="mt-4 grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <header className="flex gap-4 sm:gap-6">
            <ProviderAvatar
              name={provider.name}
              className="size-20 text-2xl sm:size-28 sm:text-4xl"
            />
            <div>
              <h1 className="text-3xl sm:text-4xl">{provider.name}</h1>
              <p className="mt-1 text-lg">{trade?.name}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                <RatingSummary rating={provider.rating} count={provider.reviews.length} />
                {provider.verified && <VerifiedBadge />}
              </div>
            </div>
          </header>

          <ButtonLink
            to={paths.bookings}
            className="mt-6 w-full text-lg sm:w-auto sm:px-10"
          >
            Réserver
          </ButtonLink>

          <p className="mt-8 text-lg">{provider.description}</p>
          <p className="mt-3 flex items-center gap-2 text-muted">
            <BriefcaseBusiness className="size-5" aria-hidden />
            {provider.yearsOfExperience} ans d'expérience
          </p>

          <h2 className="mt-10 mb-4 text-2xl">Services</h2>
          <ul className="grid gap-3">
            {provider.services.map((service) => (
              <li key={service} className="flex items-center gap-3">
                <Check className="size-5 shrink-0 text-brand" aria-hidden />
                {service}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 flex items-center gap-2 text-2xl">
            <MapPin className="size-6" aria-hidden />
            {provider.district}
          </h2>
          <LazyProviderMap providers={[provider]} className="h-64 lg:h-80" />
        </div>
      </div>

      <section className="mt-12 max-w-2xl">
        <h2 className="mb-5 text-2xl">Avis des clients</h2>
        <ReviewList reviews={provider.reviews} />
      </section>
      <p className="mt-6 text-sm text-muted">
        Artisan et avis d'exemple, en attendant les vrais profils.
      </p>
    </div>
  )
}
