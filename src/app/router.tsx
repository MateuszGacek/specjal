import { createBrowserRouter } from 'react-router-dom';

import { AppLayout } from '@/app/layout';
import { CateringPage } from '@/pages/CateringPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { MenuPage } from '@/pages/MenuPage';

const routes = [
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/menu',
        element: <MenuPage />,
      },
      {
        path: '/catering',
        element: <CateringPage />,
      },
      {
        path: '/kontakt',
        element: <ContactPage />,
      },
    ],
  },
];

const basename =
  import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '');

export const router = createBrowserRouter(routes, { basename });
