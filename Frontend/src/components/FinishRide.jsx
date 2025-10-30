import React from 'react'
import { Link } from 'react-router-dom'

const FinishRide = () => {
  return (
    <div className='flex flex-col border-t-1 border-gray-300 w-full'>
      <div className='flex border-b-1 border-gray-200 w-full justify-between bg-gray-100 '>
        <div className='flex p-5 gap-4 justify-center items-center'>
            <img className='w-10 h-10' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvz45iISRYk8ofQzhUDxSzvZ4bjHCmuQ60vUHiGDko9aR2GCV0uof0CPtFy4XPqvI3my8&usqp=CAU" alt="" />
            <div className='flex flex-col justify-center items-start'>
                <h1 className='font-semibold text-sm'>Esther Berry</h1>
                <div className='flex gap-1'>
                    <button className='text-[8px] bg-yellow-300 px-2 py-1 rounded-2xl '>ApplePay</button>
                    <button className='text-[8px] bg-yellow-300 px-2 py-1 rounded-2xl '>Discount</button>
                </div>
            </div>
        </div>
        <div className='p-5 flex flex-col justify-center items-end'>
            <h1 className='font-semibold text-sm'>$25.00</h1>
            <h2 className='text-[10px] text-gray-500'>2.2km</h2>
        </div> 
      </div>

      <div className='w-full'>
        <div className='border-b-1 border-gray-200 p-5'>
            <h3 className='text-[9px] text-gray-400 font-semibold'>PICK UP</h3>
            <h2 className='text-[15px]'>7958 Swift Village</h2> 
        </div>
        <div className='mb-2 p-5'>
            <h3 className='text-[9px] text-gray-400 font-semibold'>DROP OFF</h3>
            <h2 className='text-[15px]'>105 Williams St, Chiacago, US </h2> 
        </div>
        

        <div className='w-full p-5 -mt-5'>
            <Link to={'/captain-home'}><button className='bg-green-600 p-2 rounded-xl text-lg font-semibold text-white w-full block'>Finish Ride</button></Link>
            <p className='text-center text-[12px] mt-2'>Click on finish if you have completed the Ride.</p>
        </div>
            
        </div> 
      </div>
  )
}

export default FinishRide
