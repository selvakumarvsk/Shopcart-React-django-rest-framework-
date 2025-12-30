import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from './Navbar';

const SingleProduct = ({cart,AddToCart,RemoveFromCart}) => {

  const [product, setProduct] = useState([]);
  const {id} = useParams()

    useEffect(()=>{
        const fetch = async() => {
        try {
            const res = await axios.get(`http://127.0.0.1:8000/cart/product/${id}/`);
            // const data = Array.isArray(res.data)? res.data : [res.data];
            setProduct(res.data);
        }catch(err) {
            console.log('fetching product error',err);
            }
        }
        fetch();
    },[id])

    const navigate = useNavigate()

  return (
    <>
    <div className='container'>
        {/* {product.map((item)=>( */}
        <button onClick={()=>(navigate('/'))} className='btn btn-sm btn-dark my-3'>Back</button>
        <div key={product.id} className='text-start d-flex col-12'>
          <div className='col-3'>
            <img src={product.image} alt="Image not loading..." style={{width:"300px", height:"300px"}} />
          </div>
          <div className='col-6'>
            <div className='d-flex gap-2 mt-3'>
            <p className='h5'>{product.name} |</p>
            <p className='text-warning text-bg-black'>
               {
                    product.category === 1 ? "Fashion" :
                    product.category === 2 ? "Electronics" :
                    product.category === 3 ? "Appliances" :
                    product.category === 4 ? "Beauty" :
                    product.category === 5 ? "Home" :
                    product.category === 6 ? "Sports" :
                    product.category === 7 ? "Food" :
                    "Unknown"
                }
                </p>
            </div>
            <p>{product.description}</p>
            <p>Status: {product.status}</p>
            <p>Created at: {new Date(product.created_at).toLocaleString()}</p>
            <div className='d-flex gap-2'>
                <p>Price: </p>
                <p className='text-danger text-decoration-line-through'>{product.original_price}</p>
                <p className='text-success'>{product.selling_price}</p>
            </div>
            {cart.some(cartItem => cartItem.id === product.id) ? 
            <button className='btn btn-sm btn-danger' onClick={()=>(RemoveFromCart(product.id))}>Remove From cart</button>:
            <button className='btn btn-sm btn-primary' onClick={()=>(AddToCart(product))}>Add to cart</button>}
          </div>
        </div>
        {/* ))} */}
    </div>
    </>
  )
}

export default SingleProduct