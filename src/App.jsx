import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from './sections/Header'
import Footer from './sections/Footer'
import Home from './pages/Home'
import FeaturesPage from './pages/FeaturesPage'
import PricingPage from './pages/PricingPage'
import ResourcesPage from './pages/ResourcesPage'
import Dashboard from './pages/Dashboard'
import Solutions from './pages/Solutions'
import Security from './pages/Security'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import EnterpriseHub from './pages/EnterpriseHub'
import EnterprisePage from './pages/EnterprisePage'
import ScrollToTop from './components/ScrollToTop'
import PageTransition from './components/PageTransition'

const AppContent = () => {
  const location = useLocation();

  return (
    <main className='overflow-hidden bg-s1 selection:bg-p1 selection:text-s5'>
      <Header />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
          <Route path="/features" element={<PageTransition><FeaturesPage /></PageTransition>} />
          <Route path="/pricing" element={<PageTransition><PricingPage /></PageTransition>} />
          <Route path="/security" element={<PageTransition><Security /></PageTransition>} />
          <Route path="/solutions" element={<PageTransition><Solutions /></PageTransition>} />
          <Route path="/resources" element={<PageTransition><ResourcesPage /></PageTransition>} />
          <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
          <Route path="/enterprise" element={<PageTransition><EnterpriseHub /></PageTransition>} />
          <Route path="/enterprise/:slug" element={<PageTransition><EnterprisePage /></PageTransition>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </main>
  );
};

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  )
}

export default App
