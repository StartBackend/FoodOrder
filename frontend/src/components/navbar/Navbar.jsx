import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link,useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

export default function Navbar({setShowlogin}) {

const [menu,setMenu]=useState("menu")
const {getTotalCartAmount,token,setToken}=useContext(StoreContext)
const navigate=useNavigate()
const logOut=()=>{
   localStorage.removeItem("token");
   setToken("")
   navigate("/")
}

  return (
    <div className='navbar'>      
      <img src={assets.logo} alt="" className="logo" />
      
        <ul className='nav-menu'>
        <Link to='/'  onClick={()=>{
          setMenu("home")
        }} className={menu === 'home'? 'active':''}
        >Home</Link>
        <a 
        href='#explore-menu'
        onClick={()=>{
          setMenu("menu")
        }}
          className={menu === 'menu' ? 'active':''}
        >menu</a>
        {/* app-download' */}
        <a href='#app-download' onClick={()=>{
          setMenu("mobile-app")
        }}
          className={menu === 'mobile-app'? 'active':''}

        >mobile-app</a>
        <a
        href='#footer'
        onClick={()=>{
          setMenu("contact-us")
        }}
          className={menu === 'contact-us' ? 'active':''}

        >contact-us</a>
        </ul>
        
        {/* right position */}
        <div className='navbar-right'>
          <img src={assets.search_icon} alt="" />
          <div className='navbar-search-icon'>
            <Link to={'/cart'} rel="stylesheet" href="" > <img src={assets.basket_icon} alt="" /></Link>
          
            <div className= {getTotalCartAmount()==0?"":"dot"}></div>
          </div>
          {/* if token is not exists */}
         {!token?( <button onClick={()=>{
            setShowlogin(true)
          }}>sign in</button>):(<div className='nav-barprofile'>
            <img src={assets.profile_icon} alt="" />
            <ul className="nav-profile-dropdown">
              <li><img src={assets.bag_icon} alt="" />
              <p>Orders</p></li>
              <hr />
              <li onClick={logOut}>
                <img src={assets.logout_icon} alt="" /><p>Log out</p>
              </li>
            </ul>

          </div>)}
         
        </div>
        
      
    </div>
  )
}
