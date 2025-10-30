import React ,{useRef, useState} from 'react'
import gsap from 'gsap'
import {useGSAP} from '@gsap/react'
import 'remixicon/fonts/remixicon.css'
import {Link} from 'react-router-dom'
import LocationPanel from '../components/LocationPanel.jsx'
import VehiclePanel from '../components/VehiclePanel.jsx'
import ConfirmedVehicle from '../components/ConfirmedVehicle.jsx'
import LookingForDriver from '../components/LookingForDriver.jsx'
import WaitingForRider from '../components/WaitingForRider.jsx'

const UserHome = () => {

  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')
  const [panelOpen, setPanelOpen] = useState(false)
  const panelRef = useRef(null)
  const iconRef =useRef(null)
  const logoRef =useRef(null)
  const vehicleRef=useRef(null)
  const confirmedRef = useRef(null)
  const lookingRef = useRef(null)
  const waitingRiderRef = useRef(null)
  const [vehiclePanel, setVehiclePanel] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [looking, setLooking] = useState(false)
  const [waitingRider, setWaitingRider] = useState(false)

  const submitHnadler = (e)=>{
    e.preventDefault()
  }

  useGSAP(() => {
  const tl = gsap.timeline();

  if (panelOpen) {
    tl.to(panelRef.current, { height: '70%', padding: 25 })
      .to(iconRef.current, { opacity: 1 }, '<')
      .to(logoRef.current, { opacity: 0 }, '<');
  } else {
    tl.to(panelRef.current, { height: '0%', padding: 0 })
      .to(iconRef.current, { opacity: 0 }, '<')
      .to(logoRef.current, { opacity: 1 }, '<');
  }
}, [panelOpen]);

useGSAP(() => {
  const tl = gsap.timeline();

  if (vehiclePanel) {
    tl.to(vehicleRef.current, {
      transform:'translateY(0)',
    })
  } else {
    tl.to(vehicleRef.current,{
      transform:'translateY(100%)'
    })
  }
}, [vehiclePanel]);

useGSAP(() => {
  const tl = gsap.timeline();

  if (confirmed) {
    tl.to(vehicleRef.current,{
      transform:'translateY(100%)'
    })
    tl.to(confirmedRef.current, {
      transform:'translateY(0)',
    })
  } else {
    tl.to(confirmedRef.current,{
      transform:'translateY(100%)'
    })
  }
}, [confirmed]);

useGSAP(() => {
  const tl = gsap.timeline();

  if (looking) {
    tl.to(confirmedRef.current,{
      transform:'translateY(100%)'
    })
    tl.to(lookingRef.current, {
      transform:'translateY(0)',
    })
  } else {
    tl.to(lookingRef.current,{
      transform:'translateY(100%)'
    })
  }
}, [looking]);


useGSAP(() => {
  const tl = gsap.timeline();

  if (waitingRider) {
    tl.to(lookingRef.current,{
      transform:'translateY(100%)'
    })
    tl.to(waitingRiderRef.current, {
      transform:'translateY(0)',
    })
  } else {
    tl.to(waitingRiderRef.current,{
      transform:'translateY(100%)'
    })
  }
}, [looking]);

  return (
    <div className='relative h-screen overflow-hidden'>
      <Link to={'/'}><img ref={logoRef} className='absolute z-10 w-20 m-8' src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/250px-Uber_logo_2018.svg.png" alt="" /></Link>
      <div className='h-screen w-screen'>
        <img className='object-cover h-full w-full' src="https://media.nngroup.com/media/editor/2021/06/18/london-brixton-local.png" alt="" />
      </div>
      <div className='absolute bottom-0 h-screen w-screen flex flex-col justify-end'>
        <div className='bg-white p-5 h-[30%] relative'> 
          <h5 ref={iconRef} onClick={()=>setPanelOpen(false)} className='absolute top-3 right-3 opacity-0 z-20 p-5'>
            <i className="ri-arrow-down-wide-line text-xl font-bold"></i>
          </h5>
          <h3 className='font-bold text-[22px] mb-4'>Find a Trip</h3>
          <form className='flex flex-col gap-3 relative' onSubmit={(e)=>submitHnadler(e)}>
            <div className=' absolute h-18 w-[3px] bg-gray-500 top-[17%] left-5 rounded-full'></div>
            <input onClick={()=>setPanelOpen(true)} value={pickup} onChange={(e)=>setPickup(e.target.value)} type="text" placeholder='Add a pickup location' className='bg-gray-200 p-3 rounded-xl text-center'/>
            <input onClick={()=>setPanelOpen(true)} value={destination} onChange={(e)=>setDestination(e.target.value)} type="text" placeholder='Add a destination location' className='bg-gray-200 p-3 rounded-xl text-center' />
          </form>
        </div>
        <div ref={panelRef} className='bg-white h-[0%]'>
          <LocationPanel setPanelOpen={setPanelOpen} setVehiclePanel={setVehiclePanel}/>
        </div>
      </div>

      <div ref={vehicleRef} className='fixed z-10 bottom-0 p-3 w-full bg-white border-1 border-gray-200 translate-y-full'>
        <VehiclePanel setVehiclePanel={setVehiclePanel} setConfirmed={setConfirmed} />
      </div>

      <div ref={confirmedRef} className='fixed z-10 bottom-0 p-3 w-full bg-white border-1 border-gray-200 translate-y-full'>
        <ConfirmedVehicle setConfirmed={setConfirmed} setLooking={setLooking} />
      </div>

      <div ref={lookingRef} className='fixed z-10 bottom-0 p-3 w-full bg-white border-1 border-gray-200 translate-y-full'>
        <LookingForDriver/>
      </div>

      <div ref={waitingRiderRef} className='fixed z-10 bottom-0 w-full bg-white border-1 border-gray-200 pt-2 translate-y-full '>
        <WaitingForRider setWaitingRider={setWaitingRider} />
      </div>
 
    </div>
  )
}

export default UserHome
