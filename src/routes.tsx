import { Navigate, type RouteObject } from 'react-router'
import { App } from '@/App'
import { ErrorPage } from '@/pages/error'
import { Home } from '@/pages/home'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    // Loaded eagerly: it must work even when a lazy page fails to download
    errorElement: <ErrorPage />,
    // Blank while a lazy page downloads on a direct visit (/recommendations): <html>
    // already paints the background, and the wait is short
    hydrateFallbackElement: <></>,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'recommendations',
        // Lazy, so the first visit downloads only the home page (standards, section 4)
        lazy: async () => {
          const { Recommendations } = await import('@/pages/recommendations')
          return { Component: Recommendations }
        },
      },
      // Unknown URLs fall back to the home page
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]
