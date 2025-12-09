import React from 'react';
import Sidebar from '../Components/Sidebar';
import { Outlet } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 p-4 overflow-auto bg-gray-50">
        <Outlet />
      </div>
    </div>
  )
}

export default Home;
