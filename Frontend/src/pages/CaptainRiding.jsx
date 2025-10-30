import React,{useState,useRef} from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import FinishRide from '../components/FinishRide'

const CaptainRiding = () => {

    const finishRideRef = useRef(null)
    const [FinishRidePanel, setFinishRidePanel] = useState(false)

    useGSAP(()=>{
        const tl = gsap.timeline()
        if(FinishRidePanel){
            tl.to(finishRideRef.current,{
                transform:'translateY(0%)'
            })
        }
        else{
            tl.to(finishRideRef.current,{
                transform:'translateY(100%)'
            })
        }
    },[FinishRidePanel])


  return (
    <div className='w-full h-screen flex flex-col items-center '>
        
        <div className='fixed flex w-full justify-between items-center p-5'>
          <img className='w-22 mb-3' src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/250px-Uber_logo_2018.svg.png" alt="" />
        </div>
            
        <div className='h-4/5 w-full'>
            <img className='object-cover h-full w-full' src="https://media.nngroup.com/media/editor/2021/06/18/london-brixton-local.png" alt="" />
        </div>
        <div className='h-1/5 bg-yellow-400 w-full flex justify-center items-center gap-8 border-gray-300 border-1'>
            <h1 className='text-2xl font-medium'>4KM Away</h1>
            <button onClick={()=>setFinishRidePanel(true)} className='text-xl font-medium bg-green-600 rounded-xl py-2 px-5 text-white'>Complete Ride</button>
        </div>

        <div ref={finishRideRef}  className='fixed z-10 bottom-0 w-full bg-white translate-y-full'>
          <FinishRide  />
        </div>
        
    </div>

  )
}

export default CaptainRiding
