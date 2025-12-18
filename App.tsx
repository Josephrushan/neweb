
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { DataProvider } from './components/DataContext';
import HomePage from './components/HomePage';
import ServicesPage from './components/ServicesPage';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import AdminPage from './components/AdminPage';
import ProductsPage from './components/ProductsPage';
import IndustriesPage from './components/IndustriesPage';
import QuotePage from './components/QuotePage';
import PrintShopPage from './components/PrintShopPage';
import MerchandisePage from './components/MerchandisePage';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import NavigationMenu from './components/NavigationMenu';
import BackButton from './components/BackButton';

// Helper component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const App: React.FC = () => {
  return (
    <DataProvider>
      <Router>
        <ScrollToTop />
        <NavigationMenu />
        <BackButton />
        <ScrollProgress />
        <div className="w-full min-h-screen bg-black text-white selection:bg-zinc-700 selection:text-white">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/print-shop" element={<PrintShopPage />} />
            <Route path="/merchandise" element={<MerchandisePage />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </DataProvider>
  );
};

export default App;
