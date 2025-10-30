import React from 'react'

const CaptainDetails = () => {
  return (
    <>
      <div className='flex items-center justify-between py-3'>
            <div className='flex items-center gap-2'>
              <img className='w-10 h-10' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvz45iISRYk8ofQzhUDxSzvZ4bjHCmuQ60vUHiGDko9aR2GCV0uof0CPtFy4XPqvI3my8&usqp=CAU" alt="" />
              <h1 className='font-semibold'>Harsh Patel</h1>
            </div>
            <div>
              <i  className="flex items-center ri-money-rupee-circle-fill"><span className=' text-xl font-semibold'>296.20</span></i>
            </div>
          </div>
          <div className='flex items-center justify-between p-5 bg-gray-100 rounded-xl'>
            <div className='flex flex-col items-center'>
              <i className="text-2xl ri-dashboard-2-line"></i>
              <h1 className='font-semibold'>
                10.2
              </h1>
              <h2 className='text-gray-400 text-sm'>
                Hours Online
              </h2>
            </div>
            <div className='flex flex-col items-center'>
              <i className="text-2xl ri-speed-up-fill"></i>
              <h1 className='font-semibold'>
                10.2
              </h1>
              <h2 className='text-gray-400 text-sm'>
                Hours Online
              </h2>
            </div>
            <div className='flex flex-col items-center'>
              <i className="text-2xl ri-booklet-line"></i>
              <h1 className='font-semibold'>
                10.2
              </h1>
              <h2 className='text-gray-400 text-sm'>
                Hours Online
              </h2>
            </div>
          </div>
    </>
  )
}

export default CaptainDetails
