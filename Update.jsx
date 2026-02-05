import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';

const Update = () => {

  let { id } = useParams();
  const navigate = useNavigate();


  const [values, setValues] = useState({
    name: "",
    salary: "",
    role: "",
    email: "",
    phone: 0

  })

  useEffect(() => {
    axios.get("http://localhost:3000/Empolyee/" + id)
      .then((res) => { setValues(res.data) })
      .catch((err) => { console.log(err) })
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.put("http://localhost:3000/Empolyee/" + id, values)
      .then(() => {
        alert("Data Updated Successfully");
        navigate("/")
      })
      .catch((err) => { console.log(err) })
  }

  return (
    <>
      <div className='min-h-screen bg-gray-300 flex items-center justify-center p-6'>
        <div className='bg-gray-400 w-full max-w-lg p-8 rounded-2xl shadow-2xl'>
          <h1 className='text-3xl font-semibold text-center mb-6 underline'>Edit Empolyee details</h1>

          <form onSubmit={handleSubmit} className='space-y-5'>

            {/* name */}

            <div>
              <label className='block mb-1 font-medium'>Name:</label>
              <input
                type="text"
                placeholder='enter your name'
                name='name'
                value={values.name}
                className='w-full px-4 py-2 border rounded-xl'
                onChange={(e) => { setValues({ ...values, name: e.target.value }) }}
                required />
            </div>

            {/* salary */}

            <div>
              <label className='block mb-1 font-medium'>salary:</label>
              <input
                type="number"
                placeholder='enter your salary'
                name='salary'
                value={values.salary}
                onChange={(e) => { setValues({ ...values, salary: e.target.value }) }}

                className='w-full px-4 py-2 border rounded-xl'
                required />
            </div>



            <div>
              <label className='block mb-1 font-medium'>Role:</label>
              <input
                type="text"
                placeholder='enter your role'
                name='role'
                value={values.role}
                className='w-full px-4 py-2 border rounded-xl'
                onChange={(e) => { setValues({ ...values, role: e.target.value }) }}
                required />
            </div>
            {/* Email */}

            <div>
              <label className='block mb-1 font-medium'>Email:</label>
              <input
                type="email"
                placeholder='enter your mail address'
                name='email'
                value={values.email}
                className='w-full px-4 py-2 border rounded-xl'
                onChange={(e) => { setValues({ ...values, email: e.target.value }) }}
                required />
            </div>

            {/* Phone */}

            <div>
              <label className='block mb-1 font-medium'>Phone:</label>
              <input
                type="text"
                placeholder='enter your mobile number'
                name='phone'
                onChange={(e) => { setValues({ ...values, phone: e.target.value }) }}
                value={values.phone}
                className='w-full px-4 py-2 border rounded-xl'
                required />
            </div>

            <div className='flex justify-center'>
              <button
                type='submit'
                className='bg-gray-500 px-6 py-2 rounded-xl font-semibold shadow-2xl cursor-pointer'>
                Submit
              </button>

              <Link to={"/"}>
                <button className='ml-4 bg-gray-500 px-6 py-2 rounded-xl font-semibold shadow-2xl cursor-pointer'>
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

export default Update

