import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import ServicesPage from './pages/Home/services/ServicesPage';
import QuotationPage from './pages/Home/services/QuotationPage';
import MaintenancePage from './pages/Home/services/MaintenancePage';
import CarpetingPage from './pages/Home/services/CarpetingPage';
import InteriorDesignPage from './pages/Home/services/InteriorDesignPage';
import AdminServicesPage from './pages/Home/services/AdminServicesPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/quotation" element={<QuotationPage />} />
        <Route path="/services/maintenance" element={<MaintenancePage />} />
        <Route path="/services/carpeting" element={<CarpetingPage />} />
        <Route path="/services/interior-design" element={<InteriorDesignPage />} />
        <Route path="/services/admin" element={<AdminServicesPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
