import type { RouteObject } from 'react-router'
import { ErrorPage } from '@/app/ErrorPage'
import { paths } from '@/app/paths'
import { AdminOverviewPage } from '@/features/admin/pages/AdminOverviewPage'
import { AdminVerificationsPage } from '@/features/admin/pages/AdminVerificationsPage'
import { ArtisanProfilePage } from '@/features/artisan/pages/ArtisanProfilePage'
import { ArtisanRequestsPage } from '@/features/artisan/pages/ArtisanRequestsPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { RegisterPage } from '@/features/auth/pages/RegisterPage'
import { BookingsPage } from '@/features/bookings/pages/BookingsPage'
import { HomePage } from '@/features/home/pages/HomePage'
import { NotFoundPage } from '@/features/home/pages/NotFoundPage'
import { providerLoader, searchLoader } from '@/features/providers/loaders'
import { ProviderPage } from '@/features/providers/pages/ProviderPage'
import { SearchPage } from '@/features/providers/pages/SearchPage'
import { AdminLayout } from '@/layouts/AdminLayout'
import { ArtisanLayout } from '@/layouts/ArtisanLayout'
import { ClientLayout } from '@/layouts/ClientLayout'

export const routes: RouteObject[] = [
  {
    element: <ClientLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p className="container-page py-12">Chargement…</p>,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.search, element: <SearchPage />, loader: searchLoader },
      { path: paths.provider, element: <ProviderPage />, loader: providerLoader },
      { path: paths.bookings, element: <BookingsPage /> },
      { path: paths.login, element: <LoginPage /> },
      { path: paths.register, element: <RegisterPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  // Étape 3 : protéger ces deux espaces selon le rôle de l'utilisateur connecté.
  {
    element: <ArtisanLayout />,
    children: [
      { path: paths.artisan.requests, element: <ArtisanRequestsPage /> },
      { path: paths.artisan.profile, element: <ArtisanProfilePage /> },
    ],
  },
  {
    element: <AdminLayout />,
    children: [
      { path: paths.admin.overview, element: <AdminOverviewPage /> },
      { path: paths.admin.verifications, element: <AdminVerificationsPage /> },
    ],
  },
]
