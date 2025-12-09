import React, { useContext, useEffect, useState } from 'react'
import {Link} from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import {toast} from 'react-toastify';
import { doregister } from '../../service/FoodService';

const Register = () => {
    const[reg,setReg] = useState({
      name:"",
      email:"",
      password:""
    })
   const{setRegister} = useContext(StoreContext);

   const textfiledchange =(event)=>{
       const name = event.target.name;
       const value = event.target.value;

       setReg(prev =>({...prev,[name]:value}))
   }
  //console.log(reg);
  const signupbtn = async()=>{
     try {

      const response = await doregister(reg);
     if(response.status == 201){
        toast.success("Register Successfully");
        setRegister(response.data);
     }
     else{
        toast.error("Registered failed");
     }
     } catch (error) {
         console.log("something went wrong")
     }
  }                                                                   
    
  const resetbtn =() =>{
    setReg({
       name:"",
      email:"",
      password:""    })
  }

  return (
    <div className="h-screen bg-cover bg-center bg-[url('/src/assets/room.png')]">
    <div className='flex justify-center items-center pt-5'>
    <div>
        <h1 className='text-center text-3xl font-bold pb-3 text-cyan-300'>Register</h1>
        <form className='bg-white h-97 w-140 flex flex-col gap-8 justify-center rounded-xl px-5'>
            <input
            type='text'
            name='name'
            id='name'
            placeholder='Full name'
            className='border border-gray-500 w-full rounded-2xl px-2 h-8'
            required
            onChange={textfiledchange}
            value={reg.name}
            />

          <input
           type='email'
           name='email'
           id='email'
           placeholder='Your Email'
           className='border border-gray-500 w-full h-8 rounded-xl px-2'
           required
           onChange={textfiledchange}
           value={reg.email}
           />

            <input
            type='password'
            name='password'
            id='password'
            placeholder='Password'
            className='border border-gray-500 w-full rounded-2xl px-2 h-8'
            required
            onChange={textfiledchange}
            value={reg.password}
            /> 
            <button className='border-2 text-blue-700 border-blue-700 h-9 w-full rounded-md hover:scale-95 transition duration-150 cursor-pointer'
            onClick={(event) =>signupbtn(event.preventDefault())}
            >Sign Up
            </button>
            <button className='border-2 text-red-700 border-red-700 h-9 w-full rounded-md hover:scale-95 transition duration-150 cursor-pointer'
            onClick={(event) =>resetbtn(event.preventDefault())}
            >Reset
            </button>

            <p>Already have an account?<Link to="/login" className='text-blue-600'>Log In</Link></p>
        </form>
    </div>
    </div>
   </div> 
  )
}

export default Register;