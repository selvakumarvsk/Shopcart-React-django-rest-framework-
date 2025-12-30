import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const Category = ({products,cart,category,AddToCart,RemoveFromCart}) => {

const navigate = useNavigate();

const {id} = useParams();
const catId = Number(id)+1;
const [cat,setcat] = useState([]);
const [catName,setCatName] = useState([]);

useEffect(()=>{
    const fetchCat = ()=>{
    const cat1 = products.filter(item=>item.category===catId)
    setcat(cat1)
    const fltCatName = category.filter(item => item.id === catId)
    setCatName(fltCatName)
    };
    fetchCat();
},[products,category,catId]);

  return (
    <>
    <div className='container '>
        {catName.map((item,index)=>(<h4 key={index} className='mt-5 mx-3'>Category: {item.name}</h4>))}
            <div className='row mx-5 my-3 d-flex'>
                {cat.length>0 ? (<>
                {cat.map((item)=>(
                <div className='card col-3 p-2 my-1' key={item.id}>
                    <img src={item.image} alt='image' style={{width:"200px", height:"200px"}} />
                    <div className='card-body'>
                        <p className='h6'>{item.name}</p>
                        <p className='text-truncate'>{item.description}</p>
                        <div className='d-flex gap-2'>
                        <p className='text-danger text-decoration-line-through'>{item.original_price}</p>
                        <p className='text-success'>{item.selling_price}</p>
                        </div>
                        {cart.some(cartItem => cartItem.id === item.id) ? 
                        <button className='btn btn-sm btn-danger' onClick={()=>(RemoveFromCart(item.id))}>Remove From cart</button>:
                        <button className='btn btn-sm btn-primary' onClick={()=>(AddToCart(item))}>Add to cart</button>}
                        <button className='btn btn-sm btn-warning mx-2' onClick={()=>(navigate(`/product/${item.id}`))}>View product</button>
                    </div>
                </div>))} </>) : (
                <div className='container'>
                    <h4 className='text-warning'>Currently no products in this Category</h4>
                </div> )}
            </div>
        </div>
    </>
  )
}

export default Category