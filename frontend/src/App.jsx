import React, { useState } from 'react'
import Navbar from './components/navbar/Navbar'
import'./App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/Placeholder/PlaceOrder'
import Footer from './components/Footer/Footer'
import Loginpop from './components/LoginPopUp/Loginpop'


 const App = () => {
  const [showlogin,setShowlogin]=useState(false)
  return (
    <>
    {showlogin?<Loginpop setShowlogin={setShowlogin}/>:<></>}
    
     <div className='app'>
      <Navbar setShowlogin={setShowlogin}/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/order' element={<PlaceOrder/>}/>
        

      </Routes>

    </div>
  <Footer/>
    </>
   
    
  )
}
export default App;