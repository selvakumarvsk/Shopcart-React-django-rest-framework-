import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Cart = ({cart,setCart, RemoveFromCart}) => {

    const navigate = useNavigate()

    const [total,setTotal] = useState(0)

    useEffect(()=>{
        const tol = cart.reduce((acc,item)=> acc + parseInt(item.selling_price) * parseInt(item.quantity),0)
        setTotal(tol)
    },[cart])

    const handleQuantity = (id,num) =>{
        const qty = cart.map((item)=>item.id===id?{...item,quantity:item.quantity + num}:item)
        const fltCart = qty.filter(item => item.quantity>0)
        setCart(fltCart)
    }

    const handleBack = (e) => {
        e.preventDefault();
        navigate('/')
    }

  return (
    <>
    {cart.length >0 ? (
        <div className='container '>
        <button onClick={handleBack} className='btn btn-sm btn-dark my-3'>Back</button>
            <div className='row m-5 d-flex'>
                {cart.map((item)=>(
                <div className='card col-3 p-2 my-1' key={item.id}>
                    <img src={item.image} alt='image' style={{width:"200px", height:"200px"}} />
                    <div className='card-body'>
                        <p className='h6'>{item.name}</p>
                        <p className='text-truncate'>{item.description}</p>
                        <div className='gap-2 mb-2'>
                        <p>Quantity :{item.quantity}</p>
                        <button onClick={()=>{handleQuantity(item.id,+1)}} className='btn btn-sm btn-secondary mx-2 py-1'>+</button>
                        <button onClick={()=>{handleQuantity(item.id,-1)}} className='btn btn-sm btn-secondary py-1' > - </button>
                        </div>
                        <div className='d-flex gap-2'>
                        <p className='text-danger text-decoration-line-through'>{item.original_price}</p>
                        <p className='text-success'>{item.selling_price}</p>
                        </div>
                        <button className='btn btn-sm btn-danger' onClick={()=>(RemoveFromCart(item.id))}>Remove From cart</button>
                        <button className='btn btn-sm btn-warning mx-2' onClick={()=>(navigate(`/product/${item.id}`))}>View product</button>
                    </div>
                </div>))}
                <div className='my-4'>
                    <h4>Total price : {total}</h4>
                </div>
            </div>
        </div> ): (
        <div className='container min-vh-100 d-flex justify-content-center align-items-center'>
            <h3>Your cart is empty, <Link to="/">click here</Link> to add.</h3>    
        </div>)}
    </>
  )
}

export default Cart