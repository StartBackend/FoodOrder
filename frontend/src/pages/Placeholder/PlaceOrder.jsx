import React,{useContext, useState} from 'react'
import'./PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import { food_list } from '../../assets/assets';


const PlaceOrder = () => {
  const{getTotalCartAmount,token,fetchFoodlist,cartItems,url}=useContext(StoreContext);
  const [data,setData]=useState({
    firstname:"",
    lastname:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:""
    

  })
  const onChangeHandler=(event)=>{
    const name=event.target.name
    const value=event.target.value
    setData(data=>({...data,[name]:value}))
  }
  const placeOrder=async(event)=>{
    event.preventDefault()
    // to create an array object
    let orderItems=[];
    food_list.map((item)=>{
      let itemInfo=item
      if(cartItems[item._id]>0){
        let itemInfo=item
        itemInfo["quantity"]=cartItems[item._id]
        orderItems.push(itemInfo)
      }
    })
    let orderData={
      address:data,
      items:orderItems,
      amount:getTotalCartAmount()+2
    }
    let response=await axios.post(url+"/api/order/place",orderData,{headers:{
      token
    }})
    if(response.data.success){
      const{session_url}=response.data
      // The line window.location.replace(session_url) is used in JavaScript to navigate the browser to a new URL, without keeping the current page in the browser's history.
      window.location.replace(session_url)
    }
    else{
      alert("error");
    }


  }
  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className='place-order-left'>
       <p className='title'>Delivery information</p>
       <div className="multi-field">
        <input name='firstname'value={data.value} onChange={onChangeHandler} type="text" placeholder='First name'/>
        <input name='lastname' value={data.lastname} type="text" placeholder='Last name'/>
       </div>
       <input name='email' value={data.email} type="email" placeholder='email address' />
       <input name='street' value={data.street} type="text" placeholder='street' />
       <div className="multi-field">
        <input name='city' value={data.city} type="text" placeholder='City'/>
        <input name='state' value={data.state} type="text" placeholder='State'/>
       </div>
        <div className="multi-field">
        <input name='zipcode' value={data.zipcode} type="text" placeholder='Zip code'/>
        <input name='country' value={data.country} type="text" placeholder='Country'/>
       </div>
       <input name='phone' value={data.phone} type="text" placeholder='phone' />
      </div>      
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Toatal</h2>          
            <div className="cart-total-detail">
              <p> Subtotal</p>
            <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-detail">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount()===0?0:2}</p>

            </div>
            <hr />
            <div className="cart-total-detail">
              <b>Total</b>
              <b>${getTotalCartAmount()===0 ?0:getTotalCartAmount()+2}</b>
              
            </div>
            <hr />
            <button type='submit'>PROCEED TO PAYMENT</button>
          
        </div>

      </div>


    </form>
  )
}

export default PlaceOrder