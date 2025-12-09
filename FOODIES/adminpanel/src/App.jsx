import { ToastContainer } from 'react-toastify';
import { Routes, Route } from 'react-router-dom';
import AddFood from './Pages/AddFood/AddFood';
import ListFood from './Pages/ListFood/ListFood';
import Orders from './Pages/Orders/Orders';
import Home from './Home/Home';

function App() {
  return (
    <div>
      <ToastContainer/>

      <Routes>
        {/* Layout route */}
        <Route path='/' element={<Home />}>
          {/* Nested routes rendered inside Outlet */}
          <Route index element={<AddFood />} />       {/* default page */}
          <Route path='add' element={<AddFood />} />
          <Route path='list' element={<ListFood />} />
          <Route path='orders' element={<Orders />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App;
