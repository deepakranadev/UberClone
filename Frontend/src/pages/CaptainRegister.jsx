import React from 'react'
import { useState,useContext } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../context/CaptainContext'

const CaptainRegister = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [color, setColor] = useState('')
  const [plate, setPlate] = useState('')
  const [capacity, setCapacity] = useState('')
  const [vehicleType, setVehicleType] = useState('')
  const [firstName, setfirstName] = useState('')
  const [lastName, setlastName] = useState('')

  const navigate = useNavigate()
  const {captain,setcaptain} = useContext(CaptainDataContext)
  

  const submitHandler = async (e)=>{
    e.preventDefault()

    const newCaptain = {
      fullName:{
        firstName:firstName,
        lastName:lastName
      },
      email:email,
      password:password,
      vehicle:{
        color:color,
        plate:plate,
        capacity:capacity,
        vehicleType:vehicleType
      }
    }

    try {
      
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/register`,newCaptain)
      const data = response.data
      setcaptain(data.captain)
      localStorage.setItem('token',data.token)
      navigate('/captain-home')
      

    } catch (error) {
      console.log(error);
      
    }
    
    

  }

  return (
    <div className='p-7 flex flex-col justify-between h-fit'>
      <div>
        <Link to={'/'}><img className='w-22 mb-3' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSVCO4w_adxK32rCXFeKq3_NbLcR9b_js14w&s" alt="" /></Link>
        <form onSubmit={(e)=>submitHandler(e)}>
          <h3 className='font-medium text-lg mb-3'>What's your Name</h3>
          <div className='flex gap-2 mb-5'>
            <input value={firstName} onChange={(e)=>setfirstName(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-1/2' required type="text" placeholder='First Name' />
            <input value={lastName} onChange={(e)=>setlastName(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-1/2 ' required type="text" placeholder='Last Name' />
          </div>
          <h3 className='font-medium text-lg mb-3'>Enter your email</h3>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-7' required type="email" placeholder='email@example.com' />
          <h3 className='font-medium text-lg mb-3'>Enter your password</h3>
          <input value={password} onChange={(e)=>setPassword(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-5' required type="password" placeholder='**********'/>

          <hr/>

          <h2 className='font-medium text-xl mb-3 mt-2'>Vehicle Details</h2>

          <div className='flex gap-2'>
            <div className='w-1/2'>
               <h3 className='font-medium text-md mb-3'>Color</h3>
                <input value={color} onChange={(e)=>setColor(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-5' required type="text" placeholder='eg. red' />
            </div>
            <div className='w-1/2'>
               <h3 className='font-medium text-md mb-3'>Plate No.</h3>
               <input value={plate} onChange={(e)=>setPlate(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-5' required type="text" placeholder='' />
            </div>
            
          </div>

          <div className='flex gap-2'>
            <div className='w-1/2'>
              <h3 className='font-medium text-md mb-3'>Vehicle Type</h3>
              <select value={vehicleType} onChange={(e)=>setVehicleType(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-7' required  placeholder='eg. car'>
                <option value="" disabled>scroll</option>
                <option value="car">Car</option>
                <option value="auto">Auto</option>
                <option value="bike">Bike</option>
              </select> 
            </div>
            <div className='w-1/2'>
              <h3 className='font-medium text-md mb-3'>Capacity</h3>
              <input value={capacity} onChange={(e)=>setCapacity(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-7' required type="number" placeholder='' />
            </div>
          </div>  

          <button className='bg-black w-full p-3 text-white rounded-md text-md'>Create Account</button>
          <p className='text-center mt-3 font-medium'>Already Registered? <Link to={'/captain-login'} className='text-blue-800'>Login In</Link></p>
        </form>
      </div>
      <div className='mb-3' >
        <p className='text-[10px] text-gray-500 leading-tight'>By proceeding, you consent to get Calls, Whatsapp or SMS messages, including by automated means, from Uber and its affilates to the details provided</p>
      </div>
    </div>
  )
}

export default CaptainRegister