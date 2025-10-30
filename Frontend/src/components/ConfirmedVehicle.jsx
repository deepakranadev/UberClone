import React from 'react'
import carimage from '../assets/vecteezy_modern-car-isolated-on-transparent-background-3d-rendering_19609645.png'


const ConfirmedVehicle = (props) => {


  return (
    <div  className='flex flex-col items-center'>
        <h5 className='p-1 text-center w-[93%] absolute top-0'>
            <i onClick={()=>props.setConfirmed(false)}  className='text-3xl text-gray-200 ri-arrow-down-wide-line'></i>
        </h5>
        <h3 className='text-2xl text-center font-semibold mt-5'>Confirm your Ride</h3>

        <div className='w-full flex flex-col justify-between items-center'>
            <img className='w-60' src={carimage} alt="" />
            <div className='w-full flex flex-col gap-1 mb-5'>
              <div className='flex gap-5 items-start p-1'>
                <i className="p-1 ri-map-pin-fill"></i>
                <div>
                  <h3 className='font-medium text-lg'>12-Panch Ratan Colony</h3>
                  <p className='text-sm -mt-1 text-gray-600'>Rama Mandi, Jalandhar-144005</p>
                </div>
              </div>
              <div className='flex gap-5 items-start border-t-1 border-gray-300 p-1'>
                <i className="p-1 ri-user-location-fill"></i>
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
            </div>
            <button onClick={()=>{props.setLooking(true)}} className='w-full p-2 bg-green-600 text-white rounded-lg'>Confirm</button>
        </div>
        
        
    </div>
  )
}

export default ConfirmedVehicle
