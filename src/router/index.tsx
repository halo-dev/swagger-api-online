import { createBrowserRouter } from 'react-router'
import HomeView from '@/views/HomeView'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <HomeView />
    }
  ],
  {
    basename: import.meta.env.BASE_URL
  }
)

export default router
