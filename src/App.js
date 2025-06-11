
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import ServicesPage from './pages/Home/services/ServicesPage';
import QuotationPage from './pages/Home/services/QuotationPage';
import MaintenancePage from './pages/Home/services/MaintenancePage';
import CarpetingPage from './pages/Home/services/CarpetingPage';
import InteriorDesignPage from './pages/Home/services/InteriorDesignPage';
import AdminServicesPage from './pages/Home/services/AdminServicesPage';

import ProductsPage from './pages/ProductsPage/ProductsPage';
import ListProduts from './pages/ListProducts/ListProducts';
import EditProduts from './pages/EditProducts/EditProducts';
import NewProducts from './pages/NewProducts/NewProducts';

import ListOrder from './pages/ListOrder/ListOrder';
import EditOrder from './pages/EditOrders/EditOrders';
import NewOrder from './pages/NewOrder/NewOrder';

import Roles from './pages/Roles/RolesPermissions';

import Login from './pages/Login/Login';
import About from './pages/About/About';

import ListPromotions from './pages/PromotionPages/ListPromotions/ListPromotions';
import CreatePromotion from './pages/PromotionPages/CreatePromotion/CreatePromotion';
import EditPromotion from './pages/PromotionPages/EditPromotion/EditPromotion';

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
        <Route path="/products" element={<ProductsPage />} />

        {/* Ruta va a CRUD */}

        <Route path="/products/list" element={<ListProduts />} />
        <Route path="/products/edit/:id" element={<EditProduts />} />
        <Route path="/products/new" element={<NewProducts />} />

        <Route path="/order/list" element={<ListOrder />} />
        <Route path="/orders/edit/:id" element={<EditOrder />} />
        <Route path="/orders/new" element={<NewOrder />} />

        <Route path="/login" element={<Login />} />

        <Route path='/promotions/list' element={<ListPromotions/>} />
        <Route path='/promotions/create' element={<CreatePromotion/>} />
        <Route path='/promotions/edit/:idPromotion' element={<EditPromotion/>} />

        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
