import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate()
   const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState("")
  

   // Search
  let filteredData = data.filter(item=>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase())
  )

  // Pagination
  const recordsPerPage = 10;
  const lastIndex = recordsPerPage * currentPage; 
  const firstIndex = lastIndex - recordsPerPage; 
  const currentRecords= filteredData.slice(firstIndex, lastIndex)
  const totalPage = Math.ceil(data.length / recordsPerPage)

  useEffect(() => {
    axios
      .get("http://localhost:3000/Empolyee/")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleRemove = (id) =>
  {
    axios.delete("http://localhost:3000/Empolyee/"+id)
    .then(()=>{
      alert("Data Deleted Successfully!")
      window.location.reload()
    })
    .catch()
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-amber-200 to-amber-100 p-6">
        <div className="mx-auto max-w-6xl bg-amber-500 p-8 shadow-2xl rounded-2xl">



{/* Search Box */}
<div className="mb-6 flex justify-center">
  <input
    type="text"
    placeholder="Search by name or email..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-1/2 p-3 border border-gray-300 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
  />
</div>

          <div className="flex justify-center items-center mb-20">
            <h1 className="text-amber-700 font-bold text-6xl">
              Employee Details
            </h1>


            <Link to="/insert">
              <button className="bg-amber-800 text-amber-50 font-medium py-2 rounded-xl px-2 cursor-pointer ml-60">
                + Add New Record
              </button>
            </Link>

          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg shadow-md">
              <thead className="bg-amber-600 text-white">
                <tr>
                 
                  <th className="px-6 py-3 text-left font-semibold">Name</th>
                  <th className="px-6 py-3 text-left font-semibold">Salary</th>
                  <th className="px-6 py-3 text-left font-semibold">Role</th>
                  <th className="px-6 py-3 text-left font-semibold">Email</th>
                  <th className="px-6 py-3 text-left font-semibold">Phone</th>
                  <th className="px-6 py-3 text-left font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
         {currentRecords.map((record, index) => (

                  <tr
                    className="hover:bg-amber-50 transition duration-200"
                  >
                   
                    <td className="px-6 py-3">{record.name}</td>
                    <td className="px-6 py-3">{record.salary}</td>
                    <td className="px-6 py-3">{record.role}</td>
                    <td className="px-6 py-3">{record.email}</td>
                    <td className="px-6 py-3">{record.phone}</td>
                    <td className="px-6 py-3">
                     <Link to={`/update/${record.id}`}> <button className="bg-amber-400 px-4 py-2 rounded-2xl cursor-pointer text-white hover:bg-amber-800">Update</button> </Link>

                     <Link> <button onClick={(e)=>{handleRemove(record.id)}} className="bg-amber-400 px-4 py-2 rounded-2xl cursor-pointer text-white hover:bg-amber-800">Delete</button> </Link>

                     <Link to={`/read/${record.id}`}> <button className="bg-yellow-400 px-4 py-2 rounded-2xl cursor-pointer text-white hover:bg-yellow-800">Read</button></Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
             <center>

              <button
              className="mr-2 bg-blue-500 px-4 py-2 rounded-2xl text-white cursor-pointer hover:bg-blue-900"
              onClick={()=>{setCurrentPage(currentPage-1)}}
              disabled={currentPage === 1}>
                Previous</button>

              <span>{currentPage} of {totalPage}</span>

              <button
              className="ml-2 bg-indigo-500 px-4 py-2 rounded-2xl text-white cursor-pointer hover:bg-blue-900"
              onClick={()=>{setCurrentPage(currentPage+1)}}
              disabled={currentPage === totalPage}>Next</button>

            </center> 



          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
