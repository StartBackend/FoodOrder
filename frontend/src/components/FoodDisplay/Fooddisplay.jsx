import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'
import './Fooddisplay.css'

const Fooddisplay = ({category}) => {
    const {food_list}=useContext(StoreContext)
    
  return (
    <div className='food-display' id='food-display'>
        <h2>top dishes here you</h2>
        <div className="food-display-list">
            {
                food_list.map((item,index)=>{
                    // to display seleted food
                    if (category==="All"||category===item.category){
                        return <FoodItem key={index} id={item._id} name={item.name} price={item.price} category={item.category} description={item.description} image={item.image}></FoodItem>
                    }
                    
                })
            }
        </div>


    </div>
  )
}

export default Fooddisplay