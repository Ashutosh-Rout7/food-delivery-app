import React, { useState } from 'react'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'

const Home = () => {

  return (
    <div>
      <ExploreMenu/>
       <hr className='text-gray-100'></hr>
      <FoodDisplay/>
    </div>
  )
}

export default Home