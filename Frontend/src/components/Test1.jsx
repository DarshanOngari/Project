import React from 'react'

const Test1 = () => {
  return (
    <>
      <form className='Test1'>
        <h1>Registration</h1>

        <div className="form-box-1">
          <label>Name:</label>
          <input type='text' name='name'/>
        </div>

        <div className="form-box-1">
          <label>Email:</label>
          <input type='email' name='email'/>
        </div>

        <div className="form-box-1">
          <label>Password:</label>
          <input type='password' name='password'/>
        </div>

        <div className="form-box-1">
          <label>Confirm Password:</label>
          <input type='password' name='confirmpassword'/>
        </div>
      </form>
    </>
  )
}

export default Test1