import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext';
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaPlusCircle } from "react-icons/fa";
import { FaMinusCircle } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Cart = () => {

  const{foodlist,increaseQuantity,decreaseQuantity,quantites,removecart} = useContext(StoreContext);

       //cart items
       //we filterout the foodlist based on the quantites(it contains foodid)
         const cartItem = foodlist.filter(food => quantites[food.id] > 0);  //use added to the cart
          
     //calculations
       const subtotal = cartItem.reduce((acc,food) => acc + food.price * quantites[food.id],0);
       const shipping = subtotal === 0 ? 0.0 : 10 ;
       const tax = subtotal * 0.1; //10%
       const total = subtotal + shipping + tax;
  return (  
    <>
    <div>
      <h1 className='text-4xl font-bold pt-6 pl-11 text-center'>Your Shopping Cart</h1>
     <div className='flex flex-row justify-center items-center gap-6 pt-5'>
        <div className="w-[720px] min-h-[250px] bg-white rounded-xl overflow-visible shadow-xl shadow-gray-600 px-4 py-3">
         {
          cartItem.length === 0 ? (
            <p className='text-3xl font-bold text-center text-red-600'>Your cart is Empty <br/> press 'continue shopping' button</p>
          ):(
            <div>
              {
                cartItem.map((food) =>{
                  return(
                    <div key={food.id} className='min-h-[100px] w-full border border-gray-400 rounded-xl text-center flex justify-between'>
                       <img src={food.imageUrl} alt="food.category" width={100} height={30} className='rounded-xl object-cover'/>

                       <div className='pt-6'>
                        <h5 className='flex justify-center items-center text-xl font-bold'>{food.name}</h5>
                        <p>{food.category}</p>
                       </div>

                       <div className=' h-8 w-20 rounded-xl flex justify-between items-center mt-8 bg-green-700'>
                         <FaPlusCircle className='text-white cursor-pointer'onClick={() =>increaseQuantity(food.id)} values='quantites[food.id]'/>
                         <span className='text-white'></span>
                         <FaMinusCircle className='text-white cursor-pointer' onClick={() =>decreaseQuantity(food.id)} values='quantites[food.id]'/>
                       </div>

                       <div className='pt-7'>
                        <RiDeleteBin6Line className='text-xl text-red-800 cursor-pointer hover:scale-95' onClick={()=>removecart(food.id)}/>
                         <span>&#8377;{food.price}</span>
                      </div>

                      <div></div>
                    </div>
                  )
                })
              }
            </div>
          )
         }
        </div>

        <div className='h-68 w-110 rounded-3xl shadow-lg shadow-gray-700 px-7 bg-gray-300'>
           <h2 className='text-2xl font-bold pt-2'>Order Summary</h2>

        <div className='flex flex-col gap-4 pt-3 '>
            <div className='flex flex-row gap-55'>
              <span>Subtotal</span>
              <span>&#8377;{subtotal}</span>
             </div>

              <div className='flex flex-row gap-55'>
                <span>Shipping</span>
                <span>&#8377;{shipping}</span>
             </div>
              
             <div className='flex flex-row gap-65'> 
              <span>Tax</span>
              <span>&#8377;{tax}</span>
              </div>
               <hr/>
            <div className='flex flex-row gap-60'> 
              <span>Total</span>
              <span>&#8377;{total}</span>
           </div>
           <Link to="/order">
            <button className='bg-blue-700 w-full h-8 rounded-xl hover:scale-95 transition duration-300 text-white cursor-pointer'>Proceed to Checkout</button>
           </Link>
         </div>
       </div>
      </div>  
    </div>
    <div className='flex justify-center items-center pt-12'>
      <Link to="/">
        <button className='h-10 w-[180px] rounded-xl border-2 border-blue-600 text-blue-600 hover:scale-95 transition duration-300 cursor-pointer'>
        &larr; Continue Shopping
          </button>
      </Link>
    </div> 
    </>
  );
}

export default Cart