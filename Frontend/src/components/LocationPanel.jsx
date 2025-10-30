import React from 'react'

const LocationPanel = (props) => {

  const locations = [
    "27-A Panch Ratan Colony, Rama Mandi, Jalandhar - 144005",
    "27-A Panch Ratan Colony, Rama Mandi, Jalandhar - 144005",
    "27-A Panch Ratan Colony, Rama Mandi, Jalandhar - 144005",
    "27-A Panch Ratan Colony, Rama Mandi, Jalandhar - 144005",
  ]

  return (
    <div>
      {
        locations.map(function(elem,idx){
          return <div key={idx} onClick={()=>{
            props.setVehiclePanel(true)
            props.setPanelOpen(false)
          }} className='flex border-2 border-gray-300 active:border-black rounded-xl p-2 items-center gap-5 my-3'>
                    <h3><i className="ri-map-pin-fill"></i></h3>
                    <h4 className='font-medium text-sm'>{elem}</h4>
                </div>
        })
      }
    </div>
  )
}

export default LocationPanel
