import React, {useState,useEffect} from "react";
const Employee=()=>{
    const employeeData=[
        {
            id:1,
            name:"Shwetha",
            age:25,
            isActive:1
        },
         {
            id:2,
            name:"Akshay",
            age:30,
            isActive:1
        },
         {
            id:3,
            name:"Shreya",
            age:28,
            isActive:0
        }
    ]

    const [data,setData]=useState([]);
    useEffect(()=>{
        setData(employeeData)
    })
    return(
        <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg p-6">

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Employee Management
        </h2>

        {/* Form (UI only) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <input
            type="text"
            placeholder="Employee Name"
            className="border rounded p-2"
          />

          <input
            type="number"
            placeholder="Age"
            className="border rounded p-2"
          />

          <select className="border rounded p-2">
            <option>Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <button className="bg-blue-600 text-white rounded hover:bg-blue-700">
            Add Employee
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 border">ID</th>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Age</th>
                <th className="p-3 border">Status</th>
                <th className="p-3 border">Actions</th>
              </tr>
            </thead>

            <tbody>
              {employeeData.map((emp) => (
                <tr key={emp.id} className="text-center">
                  <td className="p-3 border">{emp.id}</td>
                  <td className="p-3 border">{emp.name}</td>
                  <td className="p-3 border">{emp.age}</td>
                  <td
                    className={`p-3 border font-semibold ${
                      emp.status === "Active"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {emp.status}
                  </td>
                  <td className="p-3 border space-x-2">
                    <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">
                      Edit
                    </button>
                    <button className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
    )
}
export default Employee