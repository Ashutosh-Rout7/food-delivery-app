import React from 'react'
import { Link } from 'react-router-dom'
import mybanner from '../../assets/banner.png'

const Header = () => {
  return (
    <div className="relative w-full flex justify-center items-center">
      <img src={mybanner} alt="Banner" className='w-270 h-64 '/>
    </div>
  )
}

export default Header
