import React, { useContext } from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import { useState } from 'react'
import { CaptainDataContext } from '../context/CaptainContext'
import axios from 'axios'

const CaptainLogin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()
  const {setcaptain} = useContext(CaptainDataContext)

  const submitHandler = async (e)=> {
    e.preventDefault()
    
    const captainData = {
      email:email,
      password:password
    }

    try {
      
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/login`,captainData)
      const data = response.data
      localStorage.setItem('token',data.token)

      setcaptain(data.captain)
      navigate('/captain-home')

    } catch (error) {
      console.log(error);
      
    }

    setEmail('')
    setPassword('')
  }

  return (
    <div className='p-7 flex flex-col justify-between h-screen'>
      <div>
        <Link to={'/'}><img className='w-22 mb-3' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSVCO4w_adxK32rCXFeKq3_NbLcR9b_js14w&s" alt="" /></Link>
        <form onSubmit={(e)=>submitHandler(e)}>
          <h3 className='font-medium text-lg mb-3'>Enter your email</h3>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-7' required type="email" placeholder='email@example.com' />
          <h3 className='font-medium text-lg mb-3'>Enter your password</h3>
          <input value={password} onChange={(e)=>setPassword(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-7' required type="password" placeholder='**********'/>
          <button className='bg-black w-full p-3 text-white rounded-md text-md'>Login</button>
          <p className='text-center mt-3 font-medium'>Join a fleet? <Link to={'/captain-register'} className='text-blue-800'>Register as a captain</Link></p>
        </form>
      </div>
      <div className='mb-5' >
        <Link to={'/user-login'} className='flex items-center justify-center bg-yellow-600 text-white font-medium  w-full py-3 rounded-md'>Login as User</Link>
      </div>
    </div>
  )
}

export default CaptainLogin