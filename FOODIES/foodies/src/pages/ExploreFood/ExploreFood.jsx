import React, { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';

const ExploreFood = () => {

  return (
    <>
      <div className="flex justify-center mt-6">
        <form className="flex items-center gap-3">
          <select className="border-2 border-gray-300 rounded-xl px-3 py-1" >
            <option value="All">All</option>
            <option value="Biriyani">Biriyani</option>
            <option value="Cake">Cake</option>
            <option value="Ice-Cream">Ice-cream</option>
            <option value="Rolls">Rolls</option>
            <option value="Pizza">Pizza</option>
            <option value="Chilly-Chiken">Chilly-Chiken</option>
            <option value="Burger">Burger</option>
          </select>

          {/* SEARCH INPUT */}
          <div className="relative">
            <input
              type="text"
              name="food"
              id="food"
              placeholder="Search food..."
              className="border-2 border-gray-300 h-9 w-70 rounded-xl pl-3 pr-10"
            />
            <FaSearch className="text-gray-500 text-lg absolute right-3 top-2.5 cursor-pointer hover:scale-95" />
          </div>
        </form>
      </div>
      <FoodDisplay/>
    </>
  );
};

export default ExploreFood;
