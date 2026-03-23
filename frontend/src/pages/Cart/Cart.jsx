import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import {useNavigate} from'react-router-dom'
const Cart = () => {
  const { food_list,
    setCartItems,
    cartItems,
    addToCart,
    removeFromCart, getTotalCartAmount ,url} = useContext(StoreContext);
    const navigate=useNavigate()
  return (
    <div>
     <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-tittle">
          <p>items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {/* have to understand */}
        {
          food_list.map((item,index)=>{
            if(cartItems[item._id]>0){
              return(
                <div>
                  <div className='cart-items-tittle cart-items-item'>
                  {/* <p>{item.name}</p> */}
                  <img src={url+"/images/"+item.image} alt="" />
                  <p>{item.name}</p>
                  <p>
                    {item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>{item.price*cartItems[item._id] }</p>
                  <p onClick={()=>{
                    removeFromCart(item._id)
                  }} className='cross'>x</p>
                </div>   
                <hr />
              </div>                
              )}
          }) }
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Toatal</h2>
          
            <div className="cart-total-detail">
              <p> Subtotal</p>
            <p>${getTotalCartAmount()}</p>

            </div>
            <div className="cart-total-detail">
              <p>Delivery Fee</p>
              <p>${2}</p>

            </div>
            <div className="cart-total-detail">
              <b>Total</b>
              <b>${getTotalCartAmount()+2}</b>
              
            </div>
            <button onClick={()=>{
              navigate('/order')
              
            }}>PROCEED TO CHECKOUt</button>
          
        </div>
        {/* for promocode section  */}
        <div className="cart-promocode">
         <div>
          <p>If you have a promocode ,enter it here</p>
          <div className="cart-promocode-input">
            <input type="text" placeholder='promocode' />
            <button>Submit</button>
          </div>
         </div>
        </div>
      </div>
     
    </div>

  
    </div>
    
  )
}

export default Cart
