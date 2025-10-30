import React,{useState,useRef} from 'react'
import { Link } from 'react-router-dom'
import CaptainDetails from '../components/CaptainDetails'
import RidePopup from '../components/RidePopup'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import RideDetails from '../components/RideDetails'

const CaptainHome = () => {

  const [ridePopupPanel, setRidePopupPanel] = useState(true)
  const [rideDetailsPanel, setRideDetailsPanel] = useState(false)
  const ridePopupRef = useRef(null)
  const rideDetailsRef= useRef(null)

  useGSAP(()=>{

    const tl =gsap.timeline()
    if(ridePopupPanel){
      tl.to(ridePopupRef.current,{
        transform:'translateY(0)',
      })
    }
    else{
      tl.to(ridePopupRef.current,{
        transform:'translateY(100%)'
      })
    }

  },[ridePopupPanel])

   useGSAP(()=>{

    const tl =gsap.timeline()
    if(rideDetailsPanel){
      tl.to(rideDetailsRef.current,{
        transform:'translateY(0)',
      })
    }
    else{
      tl.to(rideDetailsRef.current,{
        transform:'translateY(100%)'
      })

    }

  },[rideDetailsPanel])

  return (
    <div className='w-full h-screen flex flex-col items-center'>
        
        <div className='fixed flex w-full justify-between items-center p-5'>
          <Link to={'/'}><img className='w-22 mb-3' src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/250px-Uber_logo_2018.svg.png" alt="" /></Link>
          <Link to={'/captain-logout'} className='w-10 h-10 rounded-full bg-white flex justify-center items-center right-2 top-2'>
                <i className="text-lg font-semibold ri-logout-box-r-line"></i>
            </Link>
        </div>
            
        <div className='h-3/5 w-full'>
            <img className='object-cover h-full w-full' src="https://media.nngroup.com/media/editor/2021/06/18/london-brixton-local.png" alt="" />
        </div>
        <div className='h-2/5 w-full p-5 flex flex-col gap-6'>
          <CaptainDetails/>
        </div>
        <div ref={ridePopupRef} className='fixed z-10 bottom-0 w-full bg-white translate-y-full'>
          <RidePopup setRidePopupPanel={setRidePopupPanel} setRideDetailsPanel={setRideDetailsPanel} />
        </div>
        <div ref={rideDetailsRef} className='fixed z-10 bottom-0 w-full bg-white translate-y-full'>
          <RideDetails  setRideDetailsPanel={setRideDetailsPanel} />
        </div>
    </div>

  )
}

export default CaptainHome
