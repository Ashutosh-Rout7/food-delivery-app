import axios from "axios";

const API_URL = 'http://localhost:8080'

export const addFood = async (fooddata,image) => {

     const formdata = new FormData();
    formdata.append("food", JSON.stringify(fooddata));
    formdata.append("file", image);

    try {
            await axios.post(`${API_URL}/add-food`, formdata, {
            headers: { "Content-Type": "multipart/form-data" },
            withCredentials: true,
            });

        }
         catch (error) {
          console.log("error", error);
          toast.error("some error occurred");
        }
      };