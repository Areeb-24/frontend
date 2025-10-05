import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'; // Import Link if you want to use it for the Edit button

const Home = () => {
  const [adminTotal, setAdminTotal] = useState(0)
  const [employeeTotal, setemployeeTotal] = useState(0)
  const [salaryTotal, setSalaryTotal] = useState(0)
  const [admins, setAdmins] = useState(null) // Initialize as null to distinguish between 'loading' and 'empty array'

  useEffect(() => {
    adminCount();
    employeeCount();
    salaryCount();
    AdminRecords();
  }, [])

  const AdminRecords = () => {
    axios.get(`${import.meta.env.VITE_API_URL}/auth/admin_records`)
    .then(result => {
      if(result.data.Status) {
        setAdmins(result.data.Result)
      } else {
         alert(result.data.Error)
         setAdmins([]) // Set to empty array on error to allow conditional rendering
      }
    })
    .catch(err => {
        console.log(err);
        setAdmins([]); // Set to empty array on network error
    })
  }
  
  const adminCount = () => {
    axios.get(`${import.meta.env.VITE_API_URL}/auth/admin_count`)
    .then(result => {
      if(result.data.Status && result.data.Result.length > 0) {
        setAdminTotal(result.data.Result[0].admin)
      }
    })
  }
  const employeeCount = () => {
    axios.get(`${import.meta.env.VITE_API_URL}/auth/employee_count`)
    .then(result => {
      if(result.data.Status && result.data.Result.length > 0) {
        setemployeeTotal(result.data.Result[0].employee)
      }
    })
  }
  const salaryCount = () => {
    axios.get(`${import.meta.env.VITE_API_URL}/auth/salary_count`)
    .then(result => {
      if(result.data.Status && result.data.Result.length > 0) {
        setSalaryTotal(result.data.Result[0].salaryOFEmp)
      } else {
        alert(result.data.Error)
      }
    })
  }
  
  // *** Admin Delete Handler (Placeholder - requires backend route) ***
  const handleDeleteAdmin = (adminId) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
        // Uncomment and replace the URL below once you have created the DELETE /auth/delete_admin/:id route
        /*
        axios.delete(`${import.meta.env.VITE_API_URL}/auth/delete_admin/` + adminId)
          .then(result => {
            if (result.data.Status) {
              AdminRecords(); 
            } else {
              alert(result.data.Error);
            }
          })
          .catch(err => console.log(err));
        */

        alert(`Admin ${adminId} deleted successfully (placeholder action).`);
        AdminRecords(); // Refreshes the admin list 
    }
  };


  return (
    <div>
      <div className='p-3 d-flex justify-content-around mt-3'>
        <div className='px-3 pt-2 pb-3 border shadow-sm w-25'>
          <div className='text-center pb-1'>
            <h4>Admin</h4>
          </div>
          <hr />
          <div className='d-flex justify-content-between'>
            <h5>Total:</h5>
            <h5>{adminTotal}</h5>
          </div>
        </div>
        <div className='px-3 pt-2 pb-3 border shadow-sm w-25'>
          <div className='text-center pb-1'>
            <h4>Employee</h4>
          </div>
          <hr />
          <div className='d-flex justify-content-between'>
            <h5>Total:</h5>
            <h5>{employeeTotal}</h5>
          </div>
        </div>
        <div className='px-3 pt-2 pb-3 border shadow-sm w-25'>
          <div className='text-center pb-1'>
            <h4>Salary</h4>
          </div>
          <hr />
          <div className='d-flex justify-content-between'>
            <h5>Total:</h5>
            <h5>${salaryTotal}</h5>
          </div>
        </div>
      </div>
      <div className='mt-4 px-5 pt-3'>
        <h3>List of Admins</h3>
        <table className='table'>
          <thead>
            <tr>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {/* *** MAJOR FIX: Conditional rendering for safe mapping ***
              1. If admins is null (initial loading state), show a loading message.
              2. If admins is an array, map the data.
            */}
            {admins === null ? (
                <tr>
                    <td colSpan="2">Loading admin records...</td>
                </tr>
            ) : admins.length > 0 ? (
                admins.map(a => (
                    <tr key={a.id}> {/* *** REQUIRED FIX: Added key prop *** */}
                        <td>{a.email}</td>
                        <td>
                            <Link
                                // NOTE: This route needs to be added to App.jsx and a component created
                                to={`/dashboard/edit_admin/${a.id}`} 
                                className="btn btn-info btn-sm me-2"
                            >
                                Edit
                            </Link>
                            <button
                                className="btn btn-warning btn-sm"
                                onClick={() => handleDeleteAdmin(a.id)}
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))
            ) : (
                <tr>
                    <td colSpan="2">No admin records found.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Home