import React from 'react'
import UserHome from './pages/UserHome.jsx'
import Start from './pages/Start.jsx'
import UserLogin from './pages/UserLogin.jsx'
import UserRegister from './pages/UserRegister.jsx'
import CaptainLogin from './pages/CaptainLogin.jsx'
import CaptainRegister from './pages/CaptainRegister.jsx'
import {Route,Routes} from 'react-router-dom'
import UserProtectWrapper from './pages/UserProtectWrapper.jsx'
import UserLogout from './pages/UserLogout.jsx'
import CaptainHome from './pages/CaptainHome.jsx'
import CaptainProtectWrapper from './pages/CaptainProtectWrapper.jsx'
import CaptainLogout from './pages/CaptainLogout.jsx'
import Riding from './pages/Riding.jsx'
import CaptainRiding from './pages/CaptainRiding.jsx'


const App = () => {
  return (
    <>
      <div>
        <Routes>
          <Route path='/' element={<Start/>}></Route>
          <Route path='/user-home' element={
            <UserProtectWrapper>
              <UserHome/>
            </UserProtectWrapper>
          }></Route>
          <Route path='/riding' element={<Riding/>}></Route>
          <Route path='/user-login' element={<UserLogin/>}></Route>
          <Route path='/user-register' element={<UserRegister/>}></Route>
          <Route path='/user-logout' element={
            <UserProtectWrapper>
              <UserLogout/>
            </UserProtectWrapper>
          }></Route>
          <Route path='/captain-home' element={
            <CaptainProtectWrapper>
              <CaptainHome/>
            </CaptainProtectWrapper>
          }></Route>
          <Route path='/captain-riding' element={<CaptainRiding/>}></Route>
          <Route path='/captain-login' element={<CaptainLogin/>}></Route>
          <Route path='/captain-register' element={<CaptainRegister/>}></Route>
          <Route path='/captain-logout' element={
            <CaptainProtectWrapper>
              <CaptainLogout/>
            </CaptainProtectWrapper>
          }></Route>
        </Routes>
      </div>
    </>
  )
}

export default App
