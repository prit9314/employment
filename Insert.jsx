import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Insert = () => {

  const [values, setValues] = useState({
    name: "",
    role: "",
    email: "",
    phone: ""
  })

  const naviagte = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:3000/Empolyee", values)
      .then(() => {
        alert('Data Sent Sucessfully')
        naviagte('/')
      })
      .catch(() => {
        alert("Error")
      })
  }


  return (
    <>
      <div className='min-h-screen bg-fuchsia-600 flex items-center justify-center p-6'>
        <div className='bg-fuchsia-300 w-full max-w-lg p-8 rounded-2xl shadow-2xl'>
          <h1 className='text-3xl font-semibold text-center mb-6'>Insert New Empolyee</h1>

          <form onSubmit={handleSubmit} className='space-y-5'>

            {/* name */}

            <div>
              <label className='block mb-1 font-medium'>Name:</label>
              <input
                type="text"
                placeholder='enter your name'
                name='name'
                className='w-full px-4 py-2 border rounded-xl'
                onChange={(e) => setValues({ ...values, name: e.target.value })}
                required />
            </div>

            {/* salary */}

            <div>
              <label className='block mb-1 font-medium'>Salary:</label>
              <input
                type="number"
                placeholder='enter your salary'
                name='salary'
                onChange={(e) => setValues({ ...values, salary: e.target.value })}
                className='w-full px-4 py-2 border rounded-xl'
                 />
            </div>

<div>
              <label className='block mb-1 font-medium'>Role:</label>
              <input
                type="text"
                placeholder='enter your Role'
                name='role'
                className='w-full px-4 py-2 border rounded-xl'
                onChange={(e) => setValues({ ...values, role: e.target.value })}
                required />
            </div>

            {/* Email */}

            <div>
              <label className='block mb-1 font-medium'>Email:</label>
              <input
                type="email"
                placeholder='enter your mail address'
                name='email'
                onChange={(e) => setValues({ ...values, email: e.target.value })}
                className='w-full px-4 py-2 border rounded-xl'
                required />
            </div>

            {/* Phone */}

            <div>
              <label className='block mb-1 font-medium'>Phone:</label>
              <input
                type="text"
                placeholder='enter your mobile number'
                name='phone'
                onChange={(e) => setValues({ ...values, phone: e.target.value })}
                className='w-full px-4 py-2 border rounded-xl'
                required />
            </div>

            <div className='flex justify-center'>
              <button
                type='submit'
                className='bg-fuchsia-500 px-6 py-2 rounded-xl font-semibold shadow-2xl cursor-pointer'>
                Submit
              </button>

              <Link to={"/"}>
                <button className='ml-4 bg-fuchsia-500 px-6 py-2 rounded-xl font-semibold shadow-2xl cursor-pointer'>
                  Back
                </button>
              </Link>
            </div>


          </form>
        </div>
      </div>
    </>
  )
}

export default Insert