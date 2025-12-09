import axios from "axios";

const API_URl1 = 'http://localhost:8080/get-foods';

 export const fetchfoodlist =async () =>{
    try {
      const token = localStorage.getItem('token');
       
        const response = await axios.get(API_URl1,{
          headers:{
            Authorization: `Bearer ${token}`
          },
        });
         return response.data;
    } catch (error) {
        console.log('error',error);
        throw error;
    }     
  }
//===========================================================================================================
  const API_URl ='http://localhost:8080/get-onefood';

  export const fetchonefood = async (fid) =>{
    try {
        const response = await axios.get(`${API_URl}/${dishid}`);
          return response.data;
    } catch (error) {
        console.log('error',error);
        throw error;
    }
  }
//===========================================================================================================
   const API_URL2 = 'http://localhost:8080/register';
       export const doregister = async (regdata)=>{
            try {
              const registerdata = await axios.post(API_URL2,regdata);
               return registerdata;
            } catch (error) {
               console.log(error);
               throw error;
            }
       }
//===========================================================================================================
  const API_URL3 = 'http://localhost:8080/login';
   export const dologin = async (logdata) =>{
    try {
      const logindata = await axios.post(API_URL3,logdata);
      return logindata;
    } catch (error) {
          console.log(error);
    }
   }
  //===========================================================================================================
   const API_URL4 = 'http://localhost:8080/add-cart';
  
   export const addTocart =async(token,dishid,foodQuantity)=>{
      try {
        const cartdata = await axios.post(`${API_URL4}/${dishid}?foodQuantity=${foodQuantity}`,{},{
          headers:{
            Authorization:`Bearer ${token}`
          }
        });
        return cartdata;
      } catch (error) {
         console.log(error);
      }
    }
  //===========================================================================================================
  const API_UR5 = 'http://localhost:8080/remove-cart';

 export const removeFromCart = async (dishid,token) => {
    try {
      const removedata = await axios.delete(`${API_UR5}/${dishid}`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
       });
       return removedata;
    } catch (error) {
      console.log(error);
    }
       
  }