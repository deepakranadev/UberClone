import React from 'react'
import { Link } from 'react-router-dom'

const Start = () => {
  return (
      <div className=' bg-cover bg-[url(https://plus.unsplash.com/premium_photo-1731842686156-74895c29a87b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dHJhZmZpYyUyMGxpZ2h0fGVufDB8fDB8fHww)] h-screen w-full flex flex-col justify-between'>
        <img className='w-20 m-8' src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/250px-Uber_logo_2018.svg.png" alt="" />
        <div className='bg-white py-3 px-5'>
          <h2 className='text-2xl font-bold'>Get Started with Uber</h2>
          <Link to={'/user-login'} className='flex items-center justify-center bg-black text-white w-full py-3 rounded-md mt-6 mb-3'>Continue </Link>
        </div>
      </div>
  )
}

export default Start
