import { useState } from 'react'
import './App.css'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import FarmerDashboard from './pages/FarmerDashboard'
import BuyerDashboard from './pages/BuyerDashboard'
import ProductOrder from './pages/ProductOrder'
import CheckoutPage from './pages/CheckoutPage'
import RealTimeAnalytics from './pages/RealTimeAnalytics'
import FarmerPage from './pages/FarmerPage'
import BuyerPage from './pages/BuyerPage'
import AdminPage from './pages/AdminPage'

// Farmer Feature Pages
import FarmerFairPricing from './pages/FarmerFairPricing'
import FarmerMarketAccess from './pages/FarmerMarketAccess'
import FarmerAnalytics from './pages/FarmerAnalytics'
import FarmerEasyManagement from './pages/FarmerEasyManagement'

// Buyer Feature Pages
import BuyerFreshProduce from './pages/BuyerFreshProduce'
import BuyerFairPrices from './pages/BuyerFairPrices'
import BuyerFastDelivery from './pages/BuyerFastDelivery'
import BuyerQualityAssured from './pages/BuyerQualityAssured'

// Admin Feature Pages
import AdminUserManagement from './pages/AdminUserManagement'
import AdminOrderManagement from './pages/AdminOrderManagement'
import AdminVerification from './pages/AdminVerification'
import AdminAnalytics from './pages/AdminAnalytics'

// Analytics Sub-pages
import AnalyticsSales from './pages/AnalyticsSales'
import AnalyticsMarketTrends from './pages/AnalyticsMarketTrends'
import AnalyticsUsers from './pages/AnalyticsUsers'
import AnalyticsRevenue from './pages/AnalyticsRevenue'

// Advanced Features
import PaymentPage from './pages/PaymentPage'
import CaptchaForm from './pages/CaptchaForm'
import AdvancedAnalytics from './pages/AdvancedAnalytics'
import ChatSystem from './pages/ChatSystem'
import NotificationCenter from './pages/NotificationCenter'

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
      {currentPage === 'buyerDashboard' && <BuyerDashboard userData={userData} handleLogout={handleLogout} navigateTo={navigateTo} />}
      {currentPage === 'productOrder' && <ProductOrder navigateTo={navigateTo} />}
      {currentPage === 'checkout' && <CheckoutPage navigateTo={navigateTo} userData={userData} />}
      {currentPage === 'analytics' && <RealTimeAnalytics userData={userData} handleLogout={handleLogout} navigateTo={navigateTo} />}
      {currentPage === 'farmerPage' && <FarmerPage navigateTo={navigateTo} />}
      {currentPage === 'buyerPage' && <BuyerPage navigateTo={navigateTo} />}
      {currentPage === 'adminPage' && <AdminPage navigateTo={navigateTo} />}
      
      {/* Farmer Feature Pages */}
      {currentPage === 'farmerFairPricing' && <FarmerFairPricing navigateTo={navigateTo} />}
      {currentPage === 'farmerMarketAccess' && <FarmerMarketAccess navigateTo={navigateTo} />}
      {currentPage === 'farmerAnalytics' && <FarmerAnalytics navigateTo={navigateTo} />}
      {currentPage === 'farmerEasyManagement' && <FarmerEasyManagement navigateTo={navigateTo} />}
      
      {/* Buyer Feature Pages */}
      {currentPage === 'buyerFreshProduce' && <BuyerFreshProduce navigateTo={navigateTo} />}
      {currentPage === 'buyerFairPrices' && <BuyerFairPrices navigateTo={navigateTo} />}
      {currentPage === 'buyerFastDelivery' && <BuyerFastDelivery navigateTo={navigateTo} />}
      {currentPage === 'buyerQualityAssured' && <BuyerQualityAssured navigateTo={navigateTo} />}
      
      {/* Admin Feature Pages */}
      {currentPage === 'adminUserManagement' && <AdminUserManagement navigateTo={navigateTo} />}
      {currentPage === 'adminOrderManagement' && <AdminOrderManagement navigateTo={navigateTo} />}
      {currentPage === 'adminVerification' && <AdminVerification navigateTo={navigateTo} />}
      {currentPage === 'adminAnalytics' && <AdminAnalytics navigateTo={navigateTo} />}
      
      {/* Analytics Sub-pages */}
      {currentPage === 'analyticsSales' && <AnalyticsSales navigateTo={navigateTo} />}
      {currentPage === 'analyticsMarketTrends' && <AnalyticsMarketTrends navigateTo={navigateTo} />}
      {currentPage === 'analyticsUsers' && <AnalyticsUsers navigateTo={navigateTo} />}
      {currentPage === 'analyticsRevenue' && <AnalyticsRevenue navigateTo={navigateTo} />}

      {/* Advanced Features */}
      {currentPage === 'payment' && <PaymentPage navigateTo={navigateTo} cart={JSON.parse(localStorage.getItem('cart') || '[]')} />}
      {currentPage === 'captcha' && <CaptchaForm navigateTo={navigateTo} onSuccess={() => navigateTo('login')} />}
      {currentPage === 'advancedAnalytics' && <AdvancedAnalytics userRole={userRole} />}
      {currentPage === 'chat' && <ChatSystem currentUser={userData?.email} />}
      
      {/* Notification Center */}
      <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 9999 }}>
        <NotificationCenter />
      </div>
    </div>
  )
}

export default App
