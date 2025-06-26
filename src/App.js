import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import ServicesPage from './pages/Home/services/ServicesPage';
import QuotationPage from './pages/Home/services/QuotationPage';
import MaintenancePage from './pages/Home/services/MaintenancePage';
import CarpetingPage from './pages/Home/services/CarpetingPage';
import InteriorDesignPage from './pages/Home/services/InteriorDesignPage';
import AdminServicesPage from './pages/Home/services/AdminServicesPage';
import MaterialsAdminPage from './pages/Home/services/MaterialsAdminPage';
import ProductsPage from './pages/ProductsPage/ProductsPage';
import ListProduts from './pages/ListProducts/ListProducts';
import EditProduts from './pages/EditProducts/EditProducts';
import NewProducts from './pages/NewProducts/NewProducts';
import QuotationActive from './pages/Home/services/QuotationActive';
import ListOrder from './pages/ListOrder/ListOrder';
import EditOrder from './pages/EditOrders/EditOrders';
import NewOrder from './pages/NewOrder/NewOrder';

import ListRaffles from './pages/Raffle/ListRaffle/ListRaffle';
import FormRaffle from './pages/Raffle/FormRaffle/FormRaffle';


import RolesPermissions from './pages/RolesPermissions/RolesPermissions';
import Login from './pages/Login/Login';

import ListPromotions from './pages/PromotionPages/ListPromotions/ListPromotions';
import CreatePromotion from './pages/PromotionPages/CreatePromotion/CreatePromotion';
import EditPromotion from './pages/PromotionPages/EditPromotion/EditPromotion';

import ListUsers from './pages/UserPages/ListUsers/ListUsers';
import CreateUser from './pages/UserPages/CreateUser/CreateUser'
import EditUser from './pages/UserPages/EditUser/EditUser';


import NotificationDefinitive from './components/organisms/NotificationDefinitive/NotificationDefinitive';

function App() {
  return (
    <NotificationDefinitive>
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
          <Route path="/adminMaterial" element={<MaterialsAdminPage />} />
          <Route path="/QuotationActive" element={<QuotationActive />} />

          {/* Ruta va a CRUD */}
          <Route path="/products/list" element={<ListProduts />} />
          <Route path="/products/edit/:id" element={<EditProduts />} />
          <Route path="/products/new" element={<NewProducts />} />

          <Route path="/order/list" element={<ListOrder />} />
          <Route path="/orders/edit/:id" element={<EditOrder />} />
          <Route path="/orders/new" element={<NewOrder />} />

          <Route path="/rolesPermissions" element={<RolesPermissions />} />
          <Route path="/login" element={<Login />} />
          <Route path="/users/create" element={<CreateUser />} />
          <Route path="/users/list" element={<ListUsers />} />
          <Route path="/users/edit/:idUser" element={<EditUser />} />

          <Route path="/raffles/list" element={<ListRaffles />} />
          <Route path="/raffles/new" element={<FormRaffle />} />
          <Route path="/raffles/edit/:id" element={<FormRaffle />} />

          {/*CRUD Promociones*/}
          <Route path="/promotions/list" element={<ListPromotions />} />
          <Route path="/promotions/edit/:idPromotion" element={<EditPromotion />} />
          <Route path="/promotions/create" element={<CreatePromotion />} />

        </Routes>
      </BrowserRouter>
    </NotificationDefinitive>
  );
}

export default App;