// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';

import ProductsPage from './pages/ProductsPage/ProductsPage';
import ListProduts from './pages/ListProducts/ListProducts';
import EditProduts from './pages/EditProducts/EditProducts';
import NewProducts from './pages/NewProducts/NewProducts';

import ListOrder from './pages/ListOrder/ListOrder';

import RolesPermissions from './pages/RolesPermissions/RolesPermissions';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta raíz va a Home */}
        <Route path="/" element={<Home />} />


        <Route path="/products" element={<ProductsPage />} />

        {/* Ruta va a CRUD */}

        <Route path="/products/list" element={<ListProduts />} />
        <Route path="/products/edit/:id" element={<EditProduts />} />
        <Route path="/products/new" element={<NewProducts />} />

        <Route path="/order/list" element={<ListOrder />} />

        <Route path="/rolesPermissions" element={<RolesPermissions />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
