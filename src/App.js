import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './Pages/Landing.js';
import Login from './Pages/Login.js'
import Register from './Pages/Register.js';
import Account from './Pages/Account.js';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
         <Route path="/login" element={<Login />} />
         <Route path="/register" element={<Register />} />
         <Route path="/account"  element={<Account />}  />
      </Routes>
    </BrowserRouter>
  );
}

export default App;