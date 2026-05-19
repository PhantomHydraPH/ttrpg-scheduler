'use client'

import { createBrowserRouter, RouterProvider, Link } from 'react-router-dom'
import { UserWeeklyCalendar } from './src/pages/UserWeeklyCalendar'
import { Home } from './src/pages/Home'
import { CampaignView } from './src/pages/CampaignView'
import { ExceptionsCalendar } from './src/pages/ExceptionsCalendar'
import { AggregateExceptionsCalendar } from './src/pages/AggregateExceptionsCalendar'
import { NewUserPage } from './src/pages/NewUserPage'
import { AttributionsPage } from './src/pages/AttributionsPage'
import { ScheduleContainer } from './src/contexts/ScheduleContainer'
import { ScheduleUserContainer } from './src/contexts/ScheduleUserContainer'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/schedule/:scheduleInviteCode',
    element: <ScheduleContainer />,
    children: [
      {
        path: '',
        element: <CampaignView />,
      },
      {
        path: 'invite',
        element: <NewUserPage />,
      },
      {
        path: 'plan',
        element: <AggregateExceptionsCalendar />,
      },
      {
        path: 'user/:userId',
        element: <ScheduleUserContainer />,
        children: [
          {
            path: '',
            element: <UserWeeklyCalendar />,
          },
          {
            path: 'exceptions',
            element: <ExceptionsCalendar />,
          },
        ],
      },
    ],
  },
  {
    path: '/attributions',
    element: <AttributionsPage />,
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
