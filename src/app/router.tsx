import { createBrowserRouter } from 'react-router-dom';

import { AppLayout } from '@/app/layout';
import { CateringPage } from '@/pages/CateringPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { MenuPage } from '@/pages/MenuPage';

export const router = createBrowserRouter([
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
]);
