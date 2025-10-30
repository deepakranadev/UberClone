import React from 'react'
import { Link } from 'react-router-dom'

const Riding = () => {
  return (
    <div className='w-full h-screen'>
        
            <Link to={'/user-home'} className='w-10 h-10 rounded-full fixed bg-white flex justify-center items-center right-2 top-2'>
                <i className="text-lg font-semibold ri-home-5-line"></i>
            </Link>
        <div className='h-1/2 w-full'>
            <img src="https://media.nngroup.com/media/editor/2021/06/18/london-brixton-local.png" alt="" />
        </div>
        <div className='h-1/2 w-full'>
        <div  className='flex flex-col items-center justify-between border-gray-300 '>
        <div className='w-full flex flex-col p-3 border-b-1 border-t-1 border-gray-300 gap-5'>
            <div className='flex justify-between'>
                <img className='w-25 h-25' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvz45iISRYk8ofQzhUDxSzvZ4bjHCmuQ60vUHiGDko9aR2GCV0uof0CPtFy4XPqvI3my8&usqp=CAU" alt="" />
                <div className='flex flex-col items-end'>
                    <h2 className='text-gray-600 -mb-1'>Alex</h2>
                    <h1 className='text-2xl font-semibold -mb-1'>KA15AK00-0</h1>
                    <h3 className='text-gray-600 -mb-1'>White Suzuki S-Presso LXI</h3>
                    <div>
                        <i className="mr-2 ri-star-fill"></i>
                        4.9
                    </div>
                </div>
            </div>
            
        </div>

        <div className='w-full flex flex-col gap-1 p-3 '>
            <div className='flex gap-5 items-start p-1'>
                <i className="p-1 ri-map-pin-fill"></i>
                <div>
                    <h3 className='font-medium text-lg'>12-Panch Ratan Colony</h3>
                    <p className='text-sm -mt-1 text-gray-600'>Rama Mandi, Jalandhar-144005</p>
                </div>
            </div>
            <div className='flex gap-5 items-start border-t-1 border-gray-300 p-1'>
                <i className="p-1 ri-money-rupee-circle-fill"></i>
                <div>
                  <h3 className='font-medium text-lg'>197.65</h3>
                  <p className='text-sm  -mt-1 text-gray-600'>Cash</p>
                </div>
              </div>
              <button m className='mt-5 w-full p-2 bg-green-600 text-white rounded-lg'>Make Payment</button>
        </div>
        
    </div>
        </div>
    </div>
  )
}

export default Riding
