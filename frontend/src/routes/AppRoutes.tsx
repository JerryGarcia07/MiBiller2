import { Route, Routes } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import AboutPage from '../pages/AboutPage'
import HomePage from '../pages/HomePage'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
