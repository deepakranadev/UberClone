import React from 'react'

const VehiclePanel = (props) => {
  return (
    <>
            <h3 onClick={()=>{
          props.setVehiclePanel(false)
        }} className='absolute right-3 top-3'><i className="ri-arrow-down-line font-semibold text-xl"></i></h3>

        <div className='text-xl font-semibold my-2 bg-gray-200 rounded-full w-fit py-2 px-4'>Choose a Vehicle</div>

        <div onClick={()=>{
          props.setConfirmed(true)
          }} className='flex  justify-between p-3 bg-white w-full border-2 border-gray-100 active:border-black rounded-xl my-3 '>
          <img className='h-15' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNgTud-9cqEEvgBDj26XOjDOs0vRxDZUPLlQ&s" alt="" />
          <div className=''>
            <h4 className='font-semibold text-md'>UberGo <span><i className="ri-user-fill"></i>4</span></h4>
            <h5 className='font-medium text-md'>2 mins away</h5>
            <p className='font-medium text-xs text-gray-500'>Affordable, compact rides</p>
          </div>
          <div>
            <h2 className='text-xl font-semibold'>$193.20</h2>
          </div>
        </div>

        <div onClick={()=>{
          props.setConfirmed(true)
          }} className='flex  justify-between p-3 bg-white w-full border-2 border-gray-100 active:border-black rounded-xl my-3'>
          <img className='h-15' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWa1kKOyTAOCtXbXoFdhDNKEci05jvYnofRQ&s" alt="" />
          <div className=''>
            <h4 className='font-semibold text-md'>Moto <span><i className="ri-user-fill"></i>1</span></h4>
            <h5 className='font-medium text-md'>3 mins away</h5>
            <p className='font-medium text-xs text-gray-500'>Affordable, motorcycle rides</p>
          </div>
          <div>
            <h2 className='text-xl font-semibold'>$165.30</h2>
          </div>
        </div>

        <div onClick={()=>{
          props.setConfirmed(true)
          }} className='flex  justify-between p-3 bg-white w-full border-2 border-gray-100 active:border-black rounded-xl my-3'>
          <img className='h-15' src="data:image/png;base64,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" alt="" />
          <div className=''>
            <h4 className='font-semibold text-md'>UberAuto <span><i className="ri-user-fill"></i>3</span></h4>
            <h5 className='font-medium text-md'>2 mins away</h5>
            <p className='font-medium text-xs text-gray-500'>Affordable, motorcycle rides</p>
          </div>
          <div>
            <h2 className='text-xl font-semibold'>$118.21</h2>
          </div>
        </div>
    </>
  )
}

export default VehiclePanel
