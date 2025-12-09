import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";

const FoodDetails = () => {
  const { onefood } = useContext(StoreContext);

 // console.log(onefood)

  if (!onefood) {
    return <div className="text-center text-gray-500 mt-10">Loading food details...</div>;
  }

  return (
    <div className="flex flex-col items-center mt-2">
      <div className="flex justify-center items-center flex-col shadow-lg shadow-gray-500 bg-white rounded-xl">
      <img src={onefood.imageUrl} alt={onefood.name} className="w-90 h-80 object-cover rounded-2xl shadow-md mb-6 mt-4" />
      <h2 className="text-2xl font-bold text-red-600">{onefood.name}</h2>
      <p className=" mt-2 max-w-md text-cente">{onefood.description}</p>
      <p className="text-green-600 font-bold text-xl mt-3">₹{onefood.price}</p>
      </div>
    </div>
  );
};

export default FoodDetails;
