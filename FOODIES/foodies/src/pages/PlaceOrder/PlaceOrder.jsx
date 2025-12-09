import React, { useContext, useState, useEffect } from "react";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {loadStripe} from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements} from "@stripe/react-stripe-js";

const STRIPE_PUBLIC_KEY = "pk_test_51SSCRaCzZ5JOvIsMdohyBByKxhtPtDtcUN3Jvt8Py4LCQg0gm30G1mVngcmYs7iaHG9tT8HDl65tdvJbfzyLWSPi00Z2wmCN8j";

const stripePromise = loadStripe(STRIPE_PUBLIC_KEY);

// ---------------------- PaymentForm Component ----------------------
const PaymentForm = ({ clientSecret, orderId, onSuccess, onFail }) => {
  const stripe = useStripe();
  const elements = useElements();

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/payment-success`,
      },
      redirect: "if_required",
    });

    if (error) {
      toast.error(error.message);
      onFail(orderId);
    } else if (paymentIntent.status === "succeeded") {
      toast.success("Payment Successful!");
      onSuccess(orderId);
    }
  };

  return (
    <form onSubmit={handlePayment} className="flex flex-col gap-4">
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe}
        className="bg-blue-800 text-white py-2 rounded-xl mt-3 hover:scale-95 transition duration-300"
      >
        Pay Now
      </button>
    </form>
  );
};

// ---------------------- Main PlaceOrder Component ----------------------
const PlaceOrder = () => {
  const navigate = useNavigate();
  const { foodlist, quantites, setQuantites } = useContext(StoreContext);

  const [data, setData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phoneno: "",
    address: "",
    state: "",
    city: "",
    zip: "",
  });

  const [clientSecret, setClientSecret] = useState(null);
  const [orderId, setOrderId] = useState(null);

  const onchangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const cartItem = foodlist.filter((food) => quantites[food.id] > 0);
  const subtotal = cartItem.reduce(
    (acc, food) => acc + food.price * quantites[food.id],
    0
  );
  const shipping = subtotal === 0 ? 0.0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const btnsubmitHandler = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to place order");
      navigate("/login");
      return;
    }

    const orderData = {
      userAddress: `${data.firstname} ${data.lastname}, ${data.address}, ${data.city}, ${data.state}, ${data.zip}`,
      email: data.email,
      phoneNumber: data.phoneno,
      orderItem: cartItem.map((item) => ({
        foodId: item.id,
        quantity: quantites[item.id],
        price: item.price * quantites[item.id],
        category: item.category,
        imageUrl: item.imageUrl,
        description: item.description,
        name: item.name,
      })),
      amount: Math.round(total * 100),
      orderStatus: "preparing",
    };

    try {
      const res = await axios.post("http://localhost:8080/api/orders", orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log(res.data.clientSecret , res.data.id)

      if (res.data.clientSecret && res.data.id) {
        setClientSecret(res.data.clientSecret);
        setOrderId(res.data.id);
        
      } else {
        toast.error("Failed to initiate payment");
      }
    } catch (err) {
      console.error(err);
      toast.error("Unable to place order");
    }
  };

  const deleteOrder = async (orderId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:8080/api/dlt-order/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  const handleSuccess = (orderId) => {
    navigate("/payment-success");
  };

  return (
    <>
      <h1 className="px-14 text-4xl font-bold italic pt-3">Billing address</h1>

      <form onSubmit={btnsubmitHandler}>
        <div className="flex flex-row gap-12 justify-center pt-3">
          {/* Billing Address Section */}
          <div className="min-h-[450px] w-180 flex flex-col gap-4 pt-2 shadow-lg shadow-gray-700">
            <div className="flex px-3 gap-2 pt-2">
              <label htmlFor="firstname">First name</label>
              <input
                type="text"
                name="firstname"
                id="firstname"
                required
                className="border border-gray-600 w-60 px-1 rounded-2xl h-9"
                onChange={onchangeHandler}
                value={data.firstname}
              />

              <label htmlFor="lastname">Last name</label>
              <input
                type="text"
                name="lastname"
                id="lastname"
                required
                className="border border-gray-600 w-60 px-1 rounded-2xl h-9"
                onChange={onchangeHandler}
                value={data.lastname}
              />
            </div>

            <div className="flex flex-col gap-3 px-3">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="border border-gray-600 px-1 rounded-xl h-9"
                onChange={onchangeHandler}
                value={data.email}
              />

              <label htmlFor="phoneno">Phone Number</label>
              <input
                type="tel"
                name="phoneno"
                id="phoneno"
                required
                pattern="[0-9]{10}"
                className="border border-gray-600 px-1 rounded-xl h-9"
                onChange={onchangeHandler}
                value={data.phoneno}
              />

              <label htmlFor="address">Address</label>
              <input
                type="text"
                name="address"
                id="address"
                required
                className="border border-gray-600 px-1 rounded-xl h-9"
                onChange={onchangeHandler}
                value={data.address}
              />
            </div>

            <div className="flex gap-3 pt-4 px-3">
              <label htmlFor="state">State</label>
              <select name="state" id="state" required className="border border-gray-600 rounded-xl" onChange={onchangeHandler}value={data.state}>
                <option value="">Select State</option>
                <option value="Odisha">Odisha</option>
                <option value="Bihar">Bihar</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Maharashtra">Maharashtra</option>
              </select>

              <label htmlFor="city">City</label>
              <select name="city" id="city" required className="border border-gray-600 rounded-xl" onChange={onchangeHandler} value={data.city}>
                <option value="">Select City</option>
                <option value="Bhubaneswar">Bhubaneswar</option>
                <option value="Cuttack">Cuttack</option>
                <option value="Jajpur">Jajpur</option>
                <option value="Jagatsinghpur">Jagatsinghpur</option>
                <option value="Salepur">Salepur</option>
              </select>

              <label htmlFor="zip">Zip</label>
              <input
                type="text"
                name="zip"
                id="zip"
                required
                pattern="[0-9]{6}"
                className="border border-gray-600 w-55 px-1 rounded-sm h-9"
                onChange={onchangeHandler}
                value={data.zip}
              />
            </div>

            <button type="submit" className="w-full text-center border bg-blue-800 text-white h-8 rounded-2xl mt-3 hover:scale-95 transition duration-300 cursor-pointer">
              Continue to Checkout
            </button>
          </div>

          {/* Cart Section */}
          <div className="min-h-[100px] w-92 rounded-sm shadow-md shadow-cyan-900 p-3">
            <h1 className="text-2xl px-3 font-bold text-blue-600">Your cart</h1>

            <div className="flex flex-col gap-5 mt-10 px-4">
              {cartItem.length === 0 ? (
                <p className="text-gray-500">Your cart is empty</p>
              ) : (
                cartItem.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <p>{item.name}</p>
                    <div>&#8377;{(item.price * quantites[item.id]).toFixed(2)}</div>
                  </div>
                ))
              )}

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>&#8377;{shipping.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Tax</span>
                <span>&#8377;{tax.toFixed(2)}</span>
              </div>

              <hr />

              <div className="flex justify-between">
                <span>Total</span>
                <span className="font-bold">&#8377;{total.toFixed(2)}</span>
              </div>
            </div>

            {/* Stripe Payment Form appears here */}
            {clientSecret && (
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <div className="mt-6 border-t pt-4">
                  <PaymentForm
                    clientSecret={clientSecret}
                    orderId={orderId}
                    onSuccess={handleSuccess}
                    onFail={deleteOrder}
                  />
                </div>
              </Elements>
            )}
          </div>
        </div>
      </form>
    </>
  );
};

export default PlaceOrder;
