import React from 'react'
import { categories } from '../../assets/assets'

const ExploreMenu = () => {

  return (
    <div>

      <div className='px-17'>
        <h1 className='text-5xl font-bold'>Explore Our Menu</h1>
        <p className='py-2'>Explore curted lists of dishes from top categories</p>
      </div>

      <div className='flex flex-row gap-10 px-12 py-2'>
         {
            categories.map((item,index) => {
               return(
                <div key={index} className='hover:scale-95 transition'>
                   <img src={item.icon} alt='foodi' height={130} width={130} className='rounded-full'/>
                   <p className='text-center font-bold'>{item.category}</p>
                </div>
               );
            })
         }
      </div>
    </div>
  )
}

export default ExploreMenu