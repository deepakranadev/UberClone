import React ,{useEffect,useContext,useState} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { UserDataContext } from '../context/UserContext'


const UserProtectWrapper = ({children}) => {

    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const {setuser} = useContext(UserDataContext)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {

        if(!token){
        navigate('/user-login')
    }
    }, [token])
    
    axios.get(`${import.meta.env.VITE_BASE_URL}/user/profile`,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    }).then((reponse)=>{
      if(reponse.status===200){
        setuser(reponse.data.user)
        setIsLoading(false)
      }
    }).catch((err)=>{
      console.log(err);
      localStorage.removeItem('token')
      navigate('/user-login')      
    })

    if(isLoading){
      <div>
        Loading.....
      </div>
    }

  return (
    <>
      {children}
    </>
  )
}

export default UserProtectWrapper
