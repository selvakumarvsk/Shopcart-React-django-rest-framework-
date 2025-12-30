import React from 'react'

const Register = () => {
    
  return (
    <>
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
    <div className="card shadow p-4" style={{ width: "400px" }}>
        <h4 className="text-center mb-4">Register</h4>
        <form>
        <div className="mb-3">
            <label htmlFor="username" className="form-label">Username</label>
            <input type="text" id="username" className="form-control" placeholder="Enter username" />
        </div>
        <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" id="email" className="form-control" placeholder="Enter email" />
        </div>
        <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" id="password" className="form-control" placeholder="Enter password" />
        </div>
        <button type="submit" className="btn btn-primary w-100"> Register </button>
        </form>
    </div>
    </div>

    </>
  )
}

export default Register