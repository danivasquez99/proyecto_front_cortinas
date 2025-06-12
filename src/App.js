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

import RolesPermissions from './pages/RolesPermissions/RolesPermissions';
import Login from './pages/Login/Login';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import UserForm from './pages/User/UserForm/UserForm';
import UserTable from './pages/User/UserTable/UserTable';

import About from './pages/About/About';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/info" element={<About />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/quotation" element={<QuotationPage />} />
        <Route path="/services/maintenance" element={<MaintenancePage />} />
        <Route path="/services/carpeting" element={<CarpetingPage />} />
        <Route path="/services/interior-design" element={<InteriorDesignPage />} />
        <Route path="/services/admin" element={<AdminServicesPage />} />
        <Route path="/products" element={<ProductsPage />} />

        {/* Rutas CRUD */}
        <Route path="/products/list" element={<ListProduts />} />
        <Route path="/products/edit/:id" element={<EditProduts />} />
        <Route path="/products/new" element={<NewProducts />} />

        <Route path="/order/list" element={<ListOrder />} />
        <Route path="/orders/edit/:id" element={<EditOrder />} />
        <Route path="/orders/new" element={<NewOrder />} />

        <Route path="/rolesPermissions" element={<RolesPermissions />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-user" element={<UserForm />} />
        <Route path="/list-users" element={<UserTable />} />
        <Route path="/update-user/:id" element={<UserForm />} />
      </Routes>
    </Router>
  );
}

export default App;
