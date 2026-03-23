import { createContext, useState, useEffect } from "react";
// this food list wilbe remove 
import { food_list } from "../assets/assets";
//this like a magic box 
export const StoreContext=createContext(null)
//the box holder who give the kids 
const StoreContextProvider=(props)=>{

    const [cartItems,setCartItems]=useState({});
    const url="http://localhost:8080"
    const [token,setToken]=useState("")
  const [food_list,setFoodList]=useState([])
    // Function to add items to the cart
  const addToCart = async(itemId) => {
   if(!cartItems[itemId]){
    // If the item is not already in the cart, add it with quantity 1set\\\\
    setCartItems((prev)=>({...prev,[itemId]:1}))
   }else {
    setCartItems((prev)=>({...prev,[itemId]:prev[itemId] +1}))
   }
   if(token){
    await axios.post(url+"/api/cart/add",{itemId},{headers:{token}})
   }
};
    // Function to remove items from the cart
const removeFromCart = async(itemId) => {
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
        if(token){
            await axios.post(url+"/api/cart/remove",{itemId},{headers:{token}})
        }       
    }  
const getTotalCartAmount=()=>{
     // find the item from food list
    let totalAmount=0;   
    for(const item in cartItems)
    {   if(cartItems[item]>0){
       let itemInfo=food_list.find((product)=>product._id===item)
        totalAmount+=itemInfo.price*cartItems[item]        
    }       
    }
    return totalAmount;
 }
const fetchFoodlist=async () => {
    const response= await axios.get(url+"/api/food/list")
    setFoodList(response.data.data)
 }
const loadCartData=async(token)=>{
    const response=await axios.post(url+"/api/cart/get",{},{headers:{token}})
    setCartItems(response.data.cartData)
 }
    useEffect(()=>{       
        async function loadData() {
            await fetchFoodlist();
          if(localStorage.getItem("token")){
            setToken(localStorage.getItem("token"))
            await loadCartData(localStorage.getItem("token"))
        }
            
        }
        loadData()

    },[])

    // mount food list in context
const contextValue={
        food_list,
        setCartItems,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken
    }
   

return (
        <StoreContext.Provider value={contextValue}>
            {
                props.children
            }
        </StoreContext.Provider>
    )


}
export default StoreContextProvider