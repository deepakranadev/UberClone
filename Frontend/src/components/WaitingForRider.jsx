import React from 'react'

const WaitingForRider = () => {
  return (
    <div  className='flex flex-col items-center  border-gray-300 '>

        <div className='flex justify-between w-full p-5 items-center'>
            <h1 className='font-semibold text-xl'>Meet at the Pickup Point</h1>
            <h2 className='flex flex-col items-center bg-black text-white px-3 py-1'>2 <span>min</span></h2>
        </div>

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
            <div className='w-1/2'>
                <input className=' text-gray-900 bg-gray-200 rounded-2xl w-40 text-center font-bold py-1' type="text" placeholder='Send a message...'/>
            </div>
            <div className='flex justify-around'>
                <div className='flex flex-col items-center'>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="rgba(25,95,165,1)"><path d="M12 1L20.2169 2.82598C20.6745 2.92766 21 3.33347 21 3.80217V13.7889C21 15.795 19.9974 17.6684 18.3282 18.7812L12 23L5.6718 18.7812C4.00261 17.6684 3 15.795 3 13.7889V3.80217C3 3.33347 3.32553 2.92766 3.78307 2.82598L12 1ZM16.4524 8.22183L11.5019 13.1709L8.67421 10.3431L7.25999 11.7574L11.5026 16L17.8666 9.63604L16.4524 8.22183Z"></path></svg>
                    <h1 className='font-semibold text-gray-800'>Safety</h1>
                </div>
                <div className='flex flex-col items-center'>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="rgba(25,95,165,1)"><path d="M13 14H11C7.54202 14 4.53953 15.9502 3.03239 18.8107C3.01093 18.5433 3 18.2729 3 18C3 12.4772 7.47715 8 13 8V3L23 11L13 19V14Z"></path></svg>
                    <h1 className='font-semibold text-gray-800'>Share my Trip</h1>
                </div>
                <div className='flex flex-col items-center'>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="rgba(25,95,165,1)"><path d="M21 16.42V19.9561C21 20.4811 20.5941 20.9167 20.0705 20.9537C19.6331 20.9846 19.2763 21 19 21C10.1634 21 3 13.8366 3 5C3 4.72371 3.01545 4.36687 3.04635 3.9295C3.08337 3.40588 3.51894 3 4.04386 3H7.5801C7.83678 3 8.05176 3.19442 8.07753 3.4498C8.10067 3.67907 8.12218 3.86314 8.14207 4.00202C8.34435 5.41472 8.75753 6.75936 9.3487 8.00303C9.44359 8.20265 9.38171 8.44159 9.20185 8.57006L7.04355 10.1118C8.35752 13.1811 10.8189 15.6425 13.8882 16.9565L15.4271 14.8019C15.5572 14.6199 15.799 14.5573 16.001 14.6532C17.2446 15.2439 18.5891 15.6566 20.0016 15.8584C20.1396 15.8782 20.3225 15.8995 20.5502 15.9225C20.8056 15.9483 21 16.1633 21 16.42Z"></path></svg>
                    <h1 className='font-semibold text-gray-800'>Call Driver</h1>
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
        </div>
    </div>
  )
}

export default WaitingForRider
