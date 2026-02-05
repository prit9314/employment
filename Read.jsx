import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Read = () => {
    const [data, setData] = useState({})
    let { id } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        axios.get('http://localhost:3000/Empolyee/' + id)
            .then((res) => { setData(res.data) })
    }, [])

    const handleDelete = (id) => {
        axios.delete("http://localhost:3000/Empolyee/" + id)
            .then(() => {
                alert("Data Deleted Successfully!")
                navigate("/")
            })
            .catch()
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-200 via-zinc-200 to-zinc-200 flex items-center justify-center p-6">
            <div className="bg-zinc-500 w-full max-w-xl p-8 rounded-2xl shadow-xl border border-gray-200">
                
                {/* Title */}
                <h1 className="text-3xl font-bold text-center mb-6 text-zinc-600">
                    Employee Details
                </h1>

                {/* Student Info */}
                <div className="space-y-4 mb-6">
                    <p className="text-lg"><span className="font-semibold text-zinc-700">Name:</span> {data.name}</p>
                    <p className="text-lg"><span className="font-semibold text-zinc-700">salary:</span> {data.salary}</p>
                    <p className="text-lg"><span className="font-semibold text-zinc-700">Role:</span> {data.role}</p>
                    <p className="text-lg"><span className="font-semibold text-zinc-700">Email:</span> {data.email}</p>
                    <p className="text-lg"><span className="font-semibold text-zinc-700">Phone:</span> {data.phone}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 justify-center">
                    <Link to={`/update/${id}`}>
                        <button className="bg-zinc-500 px-5 py-2 rounded-xl text-white font-medium shadow-md hover:bg-zinc-600 transition">
                            Update
                        </button>
                    </Link>

                    <button 
                        onClick={() => handleDelete(id)} 
                        className="bg-zinc-500 px-5 py-2 rounded-xl text-white font-medium shadow-md hover:bg-zinc-600 transition"
                    >
                        Delete
                    </button>

                    <Link to={"/"}>
                        <button className="bg-zinc-500 px-5 py-2 rounded-xl text-white font-medium shadow-md hover:bg-zinc-600 transition">
                            Back
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Read
