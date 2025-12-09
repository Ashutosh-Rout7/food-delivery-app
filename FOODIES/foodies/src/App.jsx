import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Menubar from './components/Menubar/Menubar';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import ContactUs from './pages/Contactus/ContactUs';
import ExploreFood from './pages/ExploreFood/ExploreFood';
import FoodDetails from './pages/FoodDetails/FoodDetails';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Login from './components/Login/Login';
import Register from './components/Register/Register';

function App() {
  const location = useLocation();

  // Define routes where the Header (banner) should be hidden
  const hideHeaderRoutes = ['/fooddetails','/explore','/contact','/cart','/order','/login','/register'];

  // Check if current path should show Header
  const shouldShowHeader = !hideHeaderRoutes.includes(location.pathname);

  return (
    <div>
      <ToastContainer />

      {/* Always show Menubar */}
      <Menubar />

      {/* Conditionally show Header */}
      {shouldShowHeader && <Header />}

      {/* Define your routes */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<ContactUs />} />
        <Route path='/explore' element={<ExploreFood />} />
        <Route path='/fooddetails' element={<FoodDetails />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/order' element={<PlaceOrder/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
      </Routes>
    </div>
  );
}

export default App;
