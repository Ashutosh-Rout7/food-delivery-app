import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { IoIosAddCircle } from "react-icons/io";
import { FaList } from "react-icons/fa6";
import boylogo from '../assets/logo.png'
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-7 h-scree border-2 w-64 p-4">
      <img src={boylogo} alt="logo" className="w-28 h-28 mx-auto"/>

      <button  className="flex items-center gap-2 border-b py-2 hover:scale-95 transition cursor-pointer"onClick={() => navigate("add")}>
        <IoIosAddCircle className="text-blue-900"/> Add Food
      </button>
      
      <button  className="flex items-center gap-2 border-b py-2 hover:scale-95 transition cursor-pointer" onClick={() => navigate("list")}>
        <FaList className="text-blue-900"/> List Food
      </button>
      
      <button  className="flex items-center gap-2 border-b py-2 hover:scale-95 transition cursor-pointer"  onClick={() => navigate("orders")}>
        <FaShoppingCart className="text-blue-900"/> Orders
      </button>
    </div>
  );
}

export default Sidebar;
