import React, { useContext, useEffect, useState } from 'react'
import './Loginpop.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from'axios'

const Loginpop = ({ setShowlogin }) => {
    const {url,token,setToken}=useContext(StoreContext)
    const [currentState, setCurrenstate] = useState("Login")
    const [data,setData]=useState({
        name:"",
        email:"",
        password:""
    })
    const onChangeHandler=(event)=>{
        const name=event.target.name
        const value =event.target.value 
        setData(data=>({...data,[name]:value}))       
    }
    const onLogin=async(event)=>{
        event.preventDefault();
        let newUrl = url;

    if (currentState === "Login") {
        newUrl += "/api/user/login";
    } else {
        newUrl += "/api/user/register";
    }        
     const response=await axios.post(newUrl,data)
     if(response.data.success){
        setToken(response.data.token)
        localStorage.setItem("token",response.data.token)
        setShowlogin(false)
     }   
    }  

    return (
        <div className='login-popup'>
            <form action="" className='login-popup-container'>
                <div className="login-popup-tittle">
                    <h2>{currentState}</h2>
                    <img onClick={() =>
                        setShowlogin(false)
                    } src={assets.cross_icon} alt="" />
                </div>
                <div className="login-pop-inputs">
                    {currentState === "Login" ? <></> : (
                        <input 
                         name='name'
                          onChange={onChangeHandler}
                          value={data.name}
                            type="text"
                            placeholder="Your name"
                            required
                        />
                    )}
                    <input 
                    name='email'
                    onChange={onChangeHandler} value={data.email} type="email" placeholder='enter your email' required id="" />
                    <input 
                    name='password'
                    onChange={onChangeHandler} value={data.password} type="password" placeholder='password' required />
                </div>
                <button>{currentState === "sign Up" ? "create account" : "Login"
                }</button>
                <div className="login-popup-condition">
                <input type="checkbox" required/>
                <p>By contnung i agrree to term of use &privacy policy</p>
                </div>
                {
                    currentState==="Login"?<p>create a new account? <span onClick={()=>setCurrenstate("sign Up")}>click here</span></p>:<p>Already have account? <span onClick={()=>setCurrenstate("Login")}    >login here</span></p>
                }
                
                <p>Already have an accou</p>
            </form>
        </div>
    )
}

export default Loginpop