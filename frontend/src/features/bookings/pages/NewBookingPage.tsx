import { ArrowLeft } from 'lucide-react'
import { Link, useLoaderData, useNavigate } from 'react-router'
import { paths, providerPath } from '@/app/paths'
import { PageHeader } from '@/components/ui/PageHeader'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { ProviderNotFound } from '@/features/providers/components/ProviderNotFound'
import type { providerLoader } from '@/features/providers/loaders'
import { createBooking } from '@/services/bookings'
import { BookingForm } from '../components/BookingForm'

export function NewBookingPage() {
  const { provider } = useLoaderData<typeof providerLoader>()
  const { user } = useAuth()
  const navigate = useNavigate()

  if (!provider) return <ProviderNotFound />

  return (
    <>
      <PageHeader
        title={`Réserver avec ${provider.name}`}
        subtitle="Votre demande est envoyée à l'artisan, qui l'accepte ou la refuse."
      />
      <div className="container-page max-w-xl py-8 sm:py-12">
        <Link
          to={providerPath(provider.id)}
          className="mb-4 inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-5" aria-hidden />
          Retour au profil
        </Link>
        <BookingForm
          services={provider.services}
          onSubmit={async (request) => {
            if (!user) return
            await createBooking(user, { ...request, providerId: provider.id })
            await navigate(paths.bookings, { state: { sentTo: provider.name } })
          }}
        />
      </div>
    </>
  )
}
