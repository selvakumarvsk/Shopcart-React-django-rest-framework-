import React from 'react'
import Navbar from './Navbar'
import { Link, useNavigate } from 'react-router-dom'

const FilteredProducts = ({fproducts , AddToCart,products,setFproducts}) => {

  const handleSearch = (e) =>{
      const search = e.target.value.toLowercase()
      const filtered = products.filter((item)=>
      item.name.toLowercase().includes(search) || 
      item.description.toLowercase().includes(search))
      setFproducts(filtered)
      console.log(filtered)
  }
  
const navigate = useNavigate()

  return (
    <>
    <div className='container sticky-top'>
        
        <header className='text-bg-primary'>
            <div className='row'>
                <div className='col-4 p-3 pl-5 pt-4 text-center'>
                    <h4>Shopping Cart</h4>
                </div>
                 <div className='col-4 p-3 mt-1'>
                    <form className="d-flex" role="search">
                    <input className="form-control form-control-sm me-2" type="search" placeholder="Search" onKeyDown={handleSearch} aria-label="Search"/>
                    </form>
                </div> 
                <div className='col-4 p-4 d-flex justify-content-center'>
                    <button type="button" className="btn btn-sm btn-light mx-2">Login</button>
                    <button type="button" className="btn btn-sm btn-dark mx-2">Register</button>
                    <Link to='/cart' className='text-light mx-2 mt-1'>Cart</Link>
                </div>
            </div>
        </header>
    </div>

    {/* body */}
    <div className='container '>
      <button onClick={()=>(navigate('/'))} className='btn btn-sm btn-dark my-3'>Back</button>
            <div className='row m-5 d-flex'>
                {fproducts.map((item)=>(
                <div className='card col-3 p-2 my-1' key={item.id}>
                    <img src={item.image} alt='image' style={{width:"200px", height:"200px"}} />
                    <div className='card-body'>
                        <p className='h6'>{item.name}</p>
                        <p className='text-truncate'>{item.description}</p>
                        <div className='d-flex gap-2'>
                        <p className='text-danger text-decoration-line-through'>{item.original_price}</p>
                        <p className='text-success'>{item.selling_price}</p>
                        </div>
                        <button className='btn btn-sm btn-primary' onClick={()=>(AddToCart(item))}>Add to cart</button>
                        <button className='btn btn-sm btn-warning mx-2' onClick={()=>(navigate(`/product/${item.id}`))}>View product</button>
                    </div>
                </div>))}
            </div>
        </div>
    </>
  )
}

export default FilteredProducts