import React,{Children, createContext,useState} from 'react'

export const CaptainDataContext = createContext()

const CaptainContext = ({children}) => {

    const [captain, setcaptain] = useState(null)
    const [loading, setloading] = useState(false)
    const [error, seterror] = useState(null)

    const updateCaptain = (captainData)=>{
        setcaptain(captainData)
    }

    const value ={
        captain,
        setcaptain,
        updateCaptain,
        loading,
        setloading,
        error,
        seterror
    }

  return (
    <div>
        <CaptainDataContext value={value}>
            {children}
        </CaptainDataContext>
    </div>
  )
}

export default CaptainContext
