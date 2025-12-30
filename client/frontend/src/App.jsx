import Home from "./components/Home"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SingleProduct from "./components/SingleProduct";
import Cart from "./components/Cart";
import { useEffect, useState } from "react";
import FilteredProducts from "./components/FilteredProducts";
import Navbar from "./components/Navbar";
import Register from "./components/register";
import Login from "./components/Login";
import Category from "./components/Category";
import axios from "axios";

function App() {

    const [products, setProducts] = useState([]);
    const [cart,setCart] = useState([]);
    const [category,setCategory] = useState([]);

    const AddToCart = (item) => {
        setCart(cart => [...cart,{ ...item, quantity: 1 }])
    }

    const RemoveFromCart = (id) =>{
        setCart(cart.filter(item=>item.id !== id))
    }

    useEffect(() => {
      const fetchCategories = async () => {
          try {
              const res = await axios.get("http://127.0.0.1:8000/cart/category/");
              setCategory(res.data);
          } catch (err) {
              console.error("fetching category error", err);
          }
      };

      fetchCategories();
  },[]);

  return (
    <>
    <BrowserRouter >
    <Navbar products={products} category={category} setCategory={setCategory}/>
    <Routes>
      <Route path='/' element={<Home products={products} setProducts={setProducts} cart={cart} AddToCart={AddToCart} RemoveFromCart={RemoveFromCart} />} />
      <Route path='/product/:id' element={<SingleProduct cart={cart} AddToCart={AddToCart} RemoveFromCart={RemoveFromCart} />} />
      <Route path='/cart' element={<Cart RemoveFromCart={RemoveFromCart} cart={cart} setCart={setCart} />} />
      {/* <Route path='/register' element={<Register />} />
      <Route path='/login' element={<Login />} /> */}
      <Route path='/category/:id' element={<Category category={category} products={products} cart={cart} AddToCart={AddToCart} RemoveFromCart={RemoveFromCart} />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
