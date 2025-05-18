// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';
import ProductsPage from './pages/ProductsPage/ProductsPage';
import ListProduts from './pages/ListProducts/ListProducts';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta raíz va a Home */}
        <Route path="/" element={<Home />} />

       
        <Route path="/products" element={<ProductsPage />} />

         {/* Ruta /products va a tu CRUD */}

        <Route path="/products/list" element={<ListProduts />} />
      
     
      </Routes>
    </BrowserRouter>
  );
}

export default App;
