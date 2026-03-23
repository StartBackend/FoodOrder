import React,{useContext} from 'react'
import { assets } from '../../assets/assets';
import './FoodItem.css'
import { StoreContext } from '../../context/StoreContext';
///what i
const FoodItem = ({id ,name,price,description,image,category}) => {  
       
    const {cartItems,addToCart,removeFromCart,url}=useContext(StoreContext)
    // url+/images"+image


  return (
    <div className='food-item'>
        <div className="food-img-cocntainer">
            <img src={url+"/images/"+image} alt="" className='food-item-image ' />
            {
                !cartItems[id] ? <img src={assets.add_icon_white}className='add-btn' onClick={()=>addToCart(id)}/> : <div className='food-item-count'>
                    <img src={assets.remove_icon_red}
                    onClick={()=>removeFromCart(id)}
                    alt="" />
                    <p>{cartItems[id]}</p>
                    <img src={assets.add_icon_green} alt=""                     
                    onClick={()=>addToCart(id)}
                    />
                 </div>
            }
        </div>
        <div className='food-item-descrition'>
            <div className='food-items-name-rating'>
                <p>{name}</p>
                <img src={assets.rating_starts} alt="" />
            </div>
            <p className='food-item-desc'>{description}</p>
            <p className="food-item-price">${price}</p>

        </div>

    </div>
  )
}

export default FoodItem;