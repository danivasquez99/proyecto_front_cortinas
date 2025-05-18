import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import ServicesPage from './pages/Home/services/ServicesPage';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
       <Route path="/servicios" element={<ServicesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
