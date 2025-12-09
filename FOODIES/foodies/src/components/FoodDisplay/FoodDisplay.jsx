import React, { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({ category = 'All' }) => {
  const { foodlist } = useContext(StoreContext);

  return (
    <div className="flex flex-wrap gap-6 justify-center py-3">
      {foodlist.length > 0 ? (
        foodlist.map((food) => (
          <FoodItem
            key={food.id}
            id={food.id}
            name={food.name}
            description={food.description}
            imageUrl={food.imageUrl}
            price={food.price}
          />
        ))
      ) : (
        <div className='bg-gray-300 mt-10 py-7 rounded-md shadow-md shadow-gray-700 h-40 w-180'>
        <h4 className="text-center text-red-600 text-4xl font-bold pt-3">
          No food Found<br/>
          <p className='text-green-700 pt-5 text-center text-xl italic'> You can explore all foods after loggedIn...</p>
        </h4>
        </div>
      )}
    </div>
  );
};

export default FoodDisplay;
