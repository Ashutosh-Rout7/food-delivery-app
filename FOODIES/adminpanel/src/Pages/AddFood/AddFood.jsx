import React, { useState } from "react";
import foodimg from "../../assets/upload.png";
import axios from "axios";
import { toast } from "react-toastify";
import { addFood } from "../../Services/FoodService";

function AddFood() {
  const [image, setImage] = useState(null);
  const [data, setData] = useState({
    name: "",
    description: "",
    category: "Biriyani",
    price: "",
  });

  const onchangehandler = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmithandler = async (event) => {
    event.preventDefault();
    if (!image) {
      alert("please select an image");
      return;
    }


    try {
     await addFood(data,image);
     toast.success("food added successfully");
     setData({
        name: "",
        description: "",
        category: "",
        price: "",
      });
      setImage(null);
    } catch (error) {
      toast.error("error adding food");
    }
  };

  return (
    <div>
      <h1 className="text-center text-4xl font-bold text-black border border-double">ADD FOOD HERE</h1>
    <div className="flex justify-start p-10">
      <div className="h-auto w-140">
        <form
          className="flex flex-col rounded-3xl bg-gray-200 p-4 gap-2"
          onSubmit={onSubmithandler}
        >
          <h1 className="text-2xl font-bold">Add Food</h1>
          <label htmlFor="image" className="cursor-pointer">
            <img
              src={image ? URL.createObjectURL(image) : foodimg}
              alt="image"
              className="h-20 w-20"
            />
          </label>
          <input
            onChange={(event) => setImage(event.target.files[0])}
            type="file"
            name="image"
            id="image" 
            className="hidden"
            required
          />
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            className="border-2 rounded-2xl p-1"
            required
            onChange={onchangehandler}
            value={data.name}
          />
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            id="description"
            className="h-30 w-full rounded-2xl border-2 p-1"
            required
            onChange={onchangehandler}
            value={data.description}
          />
          <label htmlFor="category">Category</label>
          <select
            name="category"
            id="category"
            className="border-2 rounded-2xl p-1"
            onChange={onchangehandler}
            value={data.category}
          >
            <option value="Biriyani">Biriyani</option>
            <option value="Cake">Cake</option>
            <option value="Ice-Cream">Ice-cream</option>
            <option value="Rolls">Rolls</option>
            <option value="Pizza">Pizza</option>
            <option value="Chilly-Chiken">Chilly-Chiken</option>
            <option value="Burger">Burger</option>
          </select>
          <label htmlFor="price">Price</label>
          <input
            type="number"
            name="price"
            id="price"
            className="w-full rounded-2xl border-2 p-1"
            required
            onChange={onchangehandler}
            value={data.price}
          />
          <button className="h-8 w-16 bg-blue-600 rounded-3xl hover:scale-95 text-white mx-auto block">
            Save
          </button>
        </form>
      </div>
    </div>
    </div>
  );
}

export default AddFood;
