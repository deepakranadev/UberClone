import React, { useContext } from 'react'
import { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import axios from 'axios'
import {UserDataContext} from '../context/UserContext.jsx'

const UserRegister =  () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setfirstName] = useState('')
  const [lastName, setlastName] = useState('')

  const navigate = useNavigate()
  const {user,setuser} = useContext(UserDataContext)

  const submitHandler = async (e)=>{
    e.preventDefault()

    const newUser = {
       fullName:{
        firstName:firstName,
        lastName:lastName
      },
      email:email,
      password:password
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/user/register`,newUser)

      const data = response.data
      setuser(data.user)
      localStorage.setItem('token',data.token)
      navigate('/user-home')
      
    } catch (error) {
      console.log(error);
      
    }
    

    setEmail('')
    setPassword('')
    setfirstName('')
    setlastName('')
    
  }

  return (
    <div className='p-7 flex flex-col justify-between h-screen'>
      <div>
        <Link to={'/'}><img className='w-22 mb-10 p-1' src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/250px-Uber_logo_2018.svg.png" alt="" /></Link>
        <form onSubmit={(e)=>submitHandler(e)}>
          <h3 className='font-medium text-lg mb-3'>What's your Name</h3>
          <div className='flex gap-2 mb-5'>
            <input value={firstName} onChange={(e)=>setfirstName(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-1/2' required type="text" placeholder='First Name' />
            <input value={lastName} onChange={(e)=>setlastName(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-1/2 ' required type="text" placeholder='Last Name' />
          </div>
          <h3 className='font-medium text-lg mb-3'>What's your email</h3>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-5' required type="email" placeholder='email@example.com' />
          <h3 className='font-medium text-lg mb-3'>Enter Password</h3>
          <input value={password} onChange={(e)=>setPassword(e.target.value)} className='bg-gray-200 px-3 py-2 rounded-md w-full mb-5' required type="password" placeholder='**********'/>
          <button className='bg-black w-full p-3 text-white rounded-md text-md'>Create Account</button>
          <p className='text-center mt-3 font-medium'>Already a User? <Link to={'/user-login'} className='text-blue-800'>Login In</Link></p>
        </form>
      </div>

      <div className='mb-3' >
        <p className='text-[10px] text-gray-500 leading-tight'>By proceeding, you consent to get Calls, Whatsapp or SMS messages, including by automated means, from Uber and its affilates to the details provided</p>
      </div>
    </div>
  )
}

export default UserRegister
