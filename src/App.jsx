import { useState } from 'react'
import './App.css'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import FarmerDashboard from './pages/FarmerDashboard'
import BuyerDashboard from './pages/BuyerDashboard'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [userRole, setUserRole] = useState(null)
  const [userData, setUserData] = useState(null)

  const handleLogin = (role, user) => {
    setUserRole(role)
    setUserData(user)
    setCurrentPage(`${role}Dashboard`)
  }

  const handleLogout = () => {
    setUserRole(null)
    setUserData(null)
    setCurrentPage('landing')
  }

  const navigateTo = (page) => {
    setCurrentPage(page)
  }

  return (
    <div className="app">
      {currentPage === 'landing' && <LandingPage navigateTo={navigateTo} />}
      {currentPage === 'login' && <LoginPage navigateTo={navigateTo} handleLogin={handleLogin} />}
      {currentPage === 'adminDashboard' && <AdminDashboard userData={userData} handleLogout={handleLogout} />}
      {currentPage === 'farmerDashboard' && <FarmerDashboard userData={userData} handleLogout={handleLogout} />}
      {currentPage === 'buyerDashboard' && <BuyerDashboard userData={userData} handleLogout={handleLogout} />}
    </div>
  )
}

export default App
