import React, { useContext } from 'react'
import myboy from '../../assets/boy.png'
import { BsCart4 } from "react-icons/bs";
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext';
import { toast } from 'react-toastify';

const Menubar = () => {
   const navigate = useNavigate();
  const handlelogout = () =>{
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    toast.success('logged out successfully');
    navigate('/login');
  }

 const{quantites} = useContext(StoreContext);
   const uniqueitemsincart = Object.values(quantites).filter(qty => qty>0).length;
  return (
    <div>
       <nav className='bg-gray-400 h-12 w-full flex items-center px-6'>
        <div className='flex flex-row gap-x-8 items-center'>
          <Link to="/"><img src={myboy} alt='boy' height={48} width={48}/></Link> 
          <Link to="/" className="text-red-600 font-bold hover:scale-95 transition">Home</Link>
          <Link to="/explore" className='hover:scale-95 transition'>Explore</Link>
          <Link to="/contact" className='hover:scale-95 transition'>Contact Us</Link>
        </div>

      <div className='flex flex-row gap-7 items-center ml-auto pr-6'>
      <Link to="/cart">
        <div className="relative inline-block">
          <BsCart4 className="text-3xl text-yellow-600" />
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {uniqueitemsincart}
          </span>
        </div>
      </Link>

    <div className='flex flex-row gap-3'>
       <div>
        {
          localStorage.getItem('token') ? (
            <button className='border h-8 px-3 rounded-xl hover:scale-95 text-white hover:bg-red-600 cursor-pointer' onClick={handlelogout}>Logout</button>
          ):
          (
         <Link to="/login"><button className='border h-8 px-3 rounded-xl hover:scale-95 text-white hover:bg-blue-600 cursor-pointer'>Login</button></Link> 
          )
        }
       </div>
         <Link to="/register"> <button className='border h-8 px-3 rounded-xl text-white hover:bg-green-800 cursor-pointer'>Register</button>  </Link>
    </div>
        
       
      </div>
  </nav>

    </div>
  )
}

export default Menubar;