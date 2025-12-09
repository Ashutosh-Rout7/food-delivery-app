import React, { useEffect, useState } from "react";
import axios from 'axios';
import {toast} from 'react-toastify'
import { RiDeleteBack2Line } from "react-icons/ri";
import { FaRupeeSign } from "react-icons/fa";

function ListFood()
{
  const[list,setList] = useState([]);

    const fetchList = async() =>{
      const response = await axios.get('http://localhost:8080/get-foods');
      //console.log(response.data);
      if(response.status == 200){
        setList(response.data);
      }else{
        toast.error('error while reading the foods');
      }
    }
   
    useEffect(()=>{
      fetchList();
       //console.log(list);
    },[]);
    
    const removeFood = async (foodId) =>{
       const response = await axios.post(`http://localhost:8080/delete-food/${foodId}`);
       await fetchList(); //after deleting refresh the table
       if(response.status == 204) {
            toast.success("food removed!");
       }else{
          toast.error("error occured while removing the food");
       }
    }

    return(
        <div className="bg-sky-60 h-screen">
          <h1 className="text-center p-2 text-3xl font-bold text-blue-500 border border-double ">LIST OF FOODS</h1>
          <div className="m-6 overflow-x-auto flex justify-center items-center">
            <table className="min-w-full border border-gray-400 border-collapse">
              <thead>
                <tr>
                  <th className="border border-gray-300 px-4 py-2">Image</th>
                  <th className="border border-gray-300 px-4 py-2">Name</th>
                  <th className="border border-gray-300 px-4 py-2">Category</th>
                  <th className="border border-gray-300 px-4 py-2">Price</th>
                  <th className="border border-gray-300 px-4 py-2">Action</th>
                </tr>
              </thead>

              <tbody>
                {
                  list.map((item,index) => {
                    return(
                      <tr key={index}>
                        <td>
                          <img src={item.imageUrl} height={48} width={48}/>
                        </td>
                        <td className="border border-gray-300 px-4 py-2">{item.name}</td>
                        <td className="border border-gray-300 px-4 py-2">{item.category}</td>
                        <td className="border border-gray-300 px-4 py-2"><FaRupeeSign />{item.price}.00</td>
                        <td className="border border-gray-300 px-4 py-2">
                       <button className="text-3xl font-bold text-red-700 hover:scale-95" onClick={() =>removeFood(item.id)}><RiDeleteBack2Line /></button>
                        </td>
                      </tr>
                    )
                  })
                }
              </tbody>
            </table>
          </div>
        </div>
    );
}
export default ListFood;