import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import UserForm from './pages/User/UserForm/UserForm';
import UserTable from './pages/User/UserTable/UserTable';

function App() {
  return (
    <Router>
      <div className="wrapper">
        <div className="content-wrapper custom-wrapper-style">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/add-user" element={<UserForm />} />
              <Route path="/list-users" element={<UserTable />} />
              <Route path="/update-user/:id" element={<UserForm />} />
            </Routes>
        </div>
      </div> 
    </Router>
  );
}

export default App;
