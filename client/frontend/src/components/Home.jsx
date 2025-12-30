import axios from 'axios';
import React, { useEffect } from 'react'
import Navbar from './Navbar';
import Product_view from './Product_view';
// import SingleProduct from './SingleProduct';

const Home = ({cart,AddToCart,RemoveFromCart,products,setProducts}) => {


    useEffect(()=>{
        const fetch = async() => {
        try {
            const res = await axios.get(`http://127.0.0.1:8000/cart/product/`);
            // const data = Array.isArray(res.data)? res.data : [res.data];
            setProducts(res.data);
        }catch(err) {
            console.log('fetching product error',err);
            }
        }
        fetch();
    },[products,setProducts])
  return (
    <>
        {/* <SingleProduct products={products}/> */}
        <Product_view products={products} cart={cart} AddToCart={AddToCart} RemoveFromCart={RemoveFromCart} />
    </>
  )
}

export default Home