import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { dologin } from '../../service/FoodService'
import { toast } from 'react-toastify'
import axios from 'axios'

const Login = () => {

 const navigate = useNavigate();
  const [login, setLogin] = useState({
    email: '',
    password: '',
  })

  const changefield = (event) => {
    const name = event.target.name
    const value = event.target.value
    setLogin((prev) => ({ ...prev, [name]: value }))
  }

  const loginbtn = async (event) => {
    event.preventDefault()
    try {
      const response = await dologin(login)
      if (response.status === 200) {
        toast.success('Login successfully')
         navigate('/');
        const { token, email } = response.data
        localStorage.setItem('token', token);
        localStorage.setItem('email', email);
      }
      else{
         toast.error('login failed');
      }
    } catch (error) {
      console.log('something went wrong');
    }
  }

  return (
    <div className="h-screen bg-cover bg-center bg-[url('/src/assets/room.png')]">
      <div className="flex justify-center items-center pt-5">
        <div>
          <h1 className="text-center text-3xl font-bold pb-3 text-cyan-300">Log In</h1>
          <form className="bg-white h-90 w-140 flex flex-col gap-8 justify-center rounded-xl px-3">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="border border-gray-500 w-full h-8 rounded-xl px-2"
              required
              onChange={changefield}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="border border-gray-500 w-full rounded-2xl px-2 h-8"
              required
              onChange={changefield}
            />
            <button
              className="border-2 text-blue-700 border-blue-700 h-9 w-full rounded-md hover:scale-95 transition duration-150 cursor-pointer"
              onClick={loginbtn}
            >
              Sign In
            </button>
            <button
              type="reset"
              className="border-2 text-red-700 border-red-700 h-9 w-full rounded-md hover:scale-95 transition duration-150 cursor-pointer"
            >
              Reset
            </button>

            <p>
              No account? <Link to="/register" className="text-blue-600">Register</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
