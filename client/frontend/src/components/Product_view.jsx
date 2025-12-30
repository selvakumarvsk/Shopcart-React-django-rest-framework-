import React from 'react'
import { useNavigate } from 'react-router-dom'

const Product_view = ({products, cart, AddToCart, RemoveFromCart}) => {

  const navigate = useNavigate()
  return (
    <>
    <div className='container '>
            <div className='row m-5 d-flex'>
                {products.map((item)=>(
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
                </div>))}
            </div>
        </div>
    </>
  )
}

export default Product_view