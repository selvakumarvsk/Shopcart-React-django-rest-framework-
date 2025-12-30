import { Link } from 'react-router-dom'
import Category from './Category'

const Navbar = ({category}) => {

// const navigate = useNavigate()

  return (
    <>
    <div className='container sticky-top'>

        <header className='text-bg-primary shadow'>
            <div className='row'>
                <div className='col-6 p-3 pl-5 pt-4 text-center'>
                    <h4>Shopping Cart</h4>
                </div>
                <div className='col-6 p-4 d-flex justify-content-center'>
                    <Link to='/' className='text-light mx-2 mt-1 '>Home</Link>
                    <Link to='/cart' className='text-light mx-2 mt-1 '>Cart</Link>
                    <div className="nav-item dropdown mt-1 mx-2">
                    <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        Categories
                    </a>
                    <ul className="dropdown-menu">
                        {category.map((item,index)=><li key={index}><Link className="dropdown-item" to={`/category/${index}`} >{item.name}</Link></li>)}
                    </ul>
                    </div>
                    {/* <button type="button" className="btn btn-sm btn-light mx-2" onClick={()=>{navigate('/login')}} >Login</button>
                    <button type="button" className="btn btn-sm btn-dark mx-2" onClick={()=>{navigate('/register')}} >Register</button> */}
                </div>
            </div>
        </header>
    </div>
    </>
  )
}

export default Navbar