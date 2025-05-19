<<<<<<< HEAD
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import ServicesPage from './pages/Home/services/ServicesPage';
import QuotationPage from './pages/Home/services/QuotationPage';
import MaintenancePage from './pages/Home/services/MaintenancePage';
import CarpetingPage from './pages/Home/services/CarpetingPage';
import InteriorDesignPage from './pages/Home/services/InteriorDesignPage';
import AdminServicesPage from './pages/Home/services/AdminServicesPage';
=======
// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';

import ProductsPage from './pages/ProductsPage/ProductsPage';
import ListProduts from './pages/ListProducts/ListProducts';
import EditProduts from './pages/EditProducts/EditProducts';
import NewProducts from './pages/NewProducts/NewProducts';

import ListOrder from './pages/ListOrder/ListOrder';
>>>>>>> dev

function App() {
  return (
    <BrowserRouter>
      <Routes>
<<<<<<< HEAD
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/quotation" element={<QuotationPage />} />
        <Route path="/services/maintenance" element={<MaintenancePage />} />
        <Route path="/services/carpeting" element={<CarpetingPage />} />
        <Route path="/services/interior-design" element={<InteriorDesignPage />} />
        <Route path="/services/admin" element={<AdminServicesPage />} />

=======
        {/* Ruta raíz va a Home */}
        <Route path="/" element={<Home />} />


        <Route path="/products" element={<ProductsPage />} />

        {/* Ruta va a CRUD */}

        <Route path="/products/list" element={<ListProduts />} />
        <Route path="/products/edit/:id" element={<EditProduts />} />
        <Route path="/products/new" element={<NewProducts />} />

        <Route path="/order/list" element={<ListOrder />} />
>>>>>>> dev
      </Routes>
    </BrowserRouter>
  );
}

export default App;
