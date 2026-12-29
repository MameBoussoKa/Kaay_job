import { Outlet, type RouteObject } from 'react-router'
import { ErrorPage } from '@/app/ErrorPage'
import { paths } from '@/app/paths'
import { RootLayout } from '@/app/RootLayout'
import { AdminOverviewPage } from '@/features/admin/pages/AdminOverviewPage'
import { AdminVerificationsPage } from '@/features/admin/pages/AdminVerificationsPage'
import { ArtisanProfilePage } from '@/features/artisan/pages/ArtisanProfilePage'
import { ArtisanRequestsPage } from '@/features/artisan/pages/ArtisanRequestsPage'
import { RequireRole } from '@/features/auth/components/RequireRole'
import { AccountPage } from '@/features/auth/pages/AccountPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { RegisterPage } from '@/features/auth/pages/RegisterPage'
import { bookingsLoader } from '@/features/bookings/loaders'
import { NewBookingPage } from '@/features/bookings/pages/NewBookingPage'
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
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p className="container-page py-12">Chargement…</p>,
    children: [
      {
        element: <ClientLayout />,
        children: [
          { path: paths.home, element: <HomePage /> },
          { path: paths.search, element: <SearchPage />, loader: searchLoader },
          { path: paths.provider, element: <ProviderPage />, loader: providerLoader },
          { path: paths.login, element: <LoginPage /> },
          { path: paths.register, element: <RegisterPage /> },
          {
            element: (
              <RequireRole only="client">
                <Outlet />
              </RequireRole>
            ),
            children: [
              { path: paths.bookings, element: <BookingsPage />, loader: bookingsLoader },
              {
                path: paths.newBooking,
                element: <NewBookingPage />,
                loader: providerLoader,
              },
              { path: paths.account, element: <AccountPage /> },
            ],
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      {
        element: (
          <RequireRole only="artisan">
            <ArtisanLayout />
          </RequireRole>
        ),
        children: [
          { path: paths.artisan.requests, element: <ArtisanRequestsPage /> },
          { path: paths.artisan.profile, element: <ArtisanProfilePage /> },
        ],
      },
      {
        element: (
          <RequireRole only="admin">
            <AdminLayout />
          </RequireRole>
        ),
        children: [
          { path: paths.admin.overview, element: <AdminOverviewPage /> },
          { path: paths.admin.verifications, element: <AdminVerificationsPage /> },
        ],
      },
    ],
  },
]
