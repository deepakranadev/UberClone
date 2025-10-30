import React ,{useContext}from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import {UserDataContext} from '../context/UserContext'

const UserLogin = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const {user,setuser} = useContext(UserDataContext)
  const navigate = useNavigate()

  const submitHandler = async (e)=>{
    e.preventDefault()
    
    const userData = {
      email:email,
      password:password
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/user/login`,userData)
      const data = response.data
      setuser(data.user)
      localStorage.setItem('token',data.token)
      navigate('/user-home')
      
    } catch (error) {
      console.log(error);
      
    }
    
    setEmail('')
    setPassword('')
  }

  return (
    <div className='p-7 flex flex-col justify-between h-screen'>
      <div>
        <Link to={'/'}><img className='w-22 mb-10 p-1' src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/250px-Uber_logo_2018.svg.png" alt="" /></Link>
        <form onSubmit={(e)=>submitHandler(e)}>
          <h3 className='font-medium text-lg mb-3'>Enter your email</h3>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-7' required type="email" placeholder='email@example.com' />
          <h3 className='font-medium text-lg mb-3'>Enter your password</h3>
          <input value={password} onChange={(e)=>setPassword(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-7' required type="password" placeholder='**********'/>
          <button className='bg-black w-full p-3 text-white rounded-md text-md'>Login</button>
          <p className='text-center mt-3 font-medium'>New Here? <Link to={'/user-register'} className='text-blue-800'>Create new account</Link></p>
        </form>
      </div>

      <div className='mb-5' >
        <Link to={'/captain-login'} className='flex items-center justify-center bg-emerald-600 text-white font-medium  w-full py-3 rounded-md'>Login as Captain</Link>
      </div>
    </div>
  )
}

export default UserLogin
