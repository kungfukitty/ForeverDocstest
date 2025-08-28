import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './styles.css'
import App from './pages/App'
import Home from './pages/Home'
import Waitlist from './pages/Waitlist'
import Ambassador from './pages/Ambassador'
import Sponsor from './pages/Sponsor'
import ChurchOutreach from './pages/ChurchOutreach'
import LaunchChecklist from './pages/LaunchChecklist'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'waitlist', element: <Waitlist /> },
      { path: 'ambassador', element: <Ambassador /> },
      { path: 'sponsor', element: <Sponsor /> },
      { path: 'church-outreach', element: <ChurchOutreach /> },
      { path: 'launch-checklist', element: <LaunchChecklist /> },
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
