import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { FaCirclePlus } from "react-icons/fa6";
import { FaCircleMinus } from "react-icons/fa6";
import {addTocart,removeFromCart} from '../../service/FoodService.js';
import { toast } from "react-toastify";

const FoodItem = ({ name, description, id, imageUrl, price }) => {

  const setIntoCart = async(id)=>{
    try {
      const token = localStorage.getItem('token');
      const response = await addTocart(token,id,1);
       if(response.status === 200 || response.status === 201){
        toast.success("food added");
       }
    } catch (error) {
       toast.error("error occur");
       console.log(error);
    }
  }

  const removecartbtn = async (id) =>{
    const token = localStorage.getItem('token');
    try {
      const response = await removeFromCart(id,token);
     if(response.status === 200 || response.status === 201){
        toast.success("food removed");
     }
    } catch (error) {
       console.log(error);
      toast.error("error occured");
     
    }  
  }

  const { loadOneData,increaseQuantity,decreaseQuantity,quantites } = useContext(StoreContext);

  const handleViewFood = () => {
    loadOneData(id); // fetch single food data
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-95 transition-all duration-300 p-4 w-64 flex flex-col">
      <img
        src={imageUrl}
        alt={name}
        className="h-45 w-full object-cover rounded-xl mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{description}</p>
        <span className="text-green-600 font-semibold text-base py-2">₹{price}</span>
        <p className="border-gray-200 border-6 rounded-2xlASDFGHJKL;'"></p>

        <div className="flex justify-between items-center py-2">
       {quantites[id] > 0 ? (
          <div className="flex items-center gap-2">
            <button className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 text-sm" onClick={() => {
              decreaseQuantity(id);
              removecartbtn(id);
              }}>
              <FaCircleMinus/>
            </button>
            <span>{quantites[id]}</span>
            <button className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 text-sm" onClick={() => {
            increaseQuantity(id);
            setIntoCart(id);
          }}>
              <FaCirclePlus/>
            </button>
          </div>
        ) : (
          <div>
            <button className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 text-sm" 
            onClick={() =>{ increaseQuantity(id)
            setIntoCart(id)
            }}>
              <FaCirclePlus className="font-bold" />
            </button>
          </div>
        )}

           <Link
            to="/fooddetails"
            onClick={handleViewFood}
            className="bg-green-500 text-white px-4 rounded-xl hover:scale-95 transition-transform"
          >
            View Food
          </Link>
      </div>
    </div>
  );
};

export default FoodItem;
