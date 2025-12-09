import React from 'react'

const ContactUs = () => {
  return (
    <div className='flex justify-center items-center pt-10'>
    <div className=' '>
        <h1 className='text-center text-3xl font-bold pb-3'>Get in Touch</h1>
        <form className='border border-gray-500  h-90 w-130 flex flex-col gap-8 justify-center rounded-xl px-3 shadow-lg shadow-gray-500'>
            <input
            type='text'
            name='fname'
            id='fname'
            placeholder='First name'
            className='border border-gray-500 w-80 rounded-2xl px-2'/>

            <input
            type='text'
            name='lname'
            id='lname'
            placeholder='Last name'
            className='border border-gray-500 w-80 rounded-2xl px-2'
            required
            />
          <input
           type='email'
           name='email1'
           id='email1'
           placeholder='Your Email'
           className='border border-gray-500 w-full h-8 rounded-xl px-2'
           required
           />

           <textarea
           type='text'
           name='tarea'
           id='tarea'
           placeholder='Your message'
           className='border border-gray-500 w-full rounded-xl px-2 pt-2 '
           required
           />

           <button className='h-9 w-full rounded-2xl bg-blue-700 hover:scale-95 transition duration-200 text-white'>Send Message</button>
        </form>
    </div>
    </div>
  )
}

export default ContactUs;