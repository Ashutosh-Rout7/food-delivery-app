import { createContext, useEffect, useState } from "react";
import {fetchfoodlist, fetchonefood} from '../service/FoodService';


export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {

      const[foodlist,setFoodlist] = useState([]);
      const[onefood,setOnefood] = useState(null);
      const[quantites,setQuantites] = useState({});
      const[register,setRegister] = useState(null);

//=============================================================================================================
  const increaseQuantity =(foodId) =>{
    setQuantites((prev) => ({...prev,[foodId]:(prev[foodId] || 0)+1}));
  }

   const decreaseQuantity =(foodId) =>{
    setQuantites((prev) => ({...prev,[foodId]:prev[foodId] > 0 ? prev[foodId] - 1 : 0}));
  }
//=============================================================================================================
    useEffect(()=>{
         async function loaddata(){
          const token = localStorage.getItem('token');
          if(!token){
            console.log("user not logged in skipping food fetch");
            return;
          }
          try{
          const data1 = await fetchfoodlist();      
          setFoodlist(data1); 
          }catch(error){
            console.log('error loading food datra'+error);
          }
            
          }
          loaddata();
    },[])
//==============================================================================================================
 
  // Define the loadOneData function OUTSIDE useEffect
  const loadOneData = async (fid) => {
    try {
      const data2 = await fetchonefood(fid);
      setOnefood(data2);
    } catch (error) {
      console.error("Error fetching one food:", error);
    }
  };
  //=============================================================================================================
   const removecart = (foodId)=>{
    setQuantites((prev)=>{
     const updatedquantities = {...prev};
     delete updatedquantities[foodId];
     return updatedquantities;
    })
   }
  //============================================================================================================

  //==========================================================================================================
    const contextvalue = {
           foodlist,
           onefood,
           loadOneData,
           increaseQuantity,
           decreaseQuantity,
           quantites,
           removecart,
           setQuantites,
           setRegister
    };

  return (
    <StoreContext.Provider value={contextvalue}>
      {props.children}
    </StoreContext.Provider>
  );
};
