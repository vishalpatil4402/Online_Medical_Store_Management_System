import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import useUserRole from '../components/useUserRole'; 


function MainLayout() {
  const role = useUserRole(); 

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-5 custom-navbar">
        <Link to="/" className="navbar-brand">Medical Store</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">

         
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>

           
            {role === 'ADMIN' && (
              <>
                <li className="nav-item">
                  <Link to="/addUserForm" className="nav-link">Add User</Link>
                </li>
                <li className="nav-item">
                  <Link to="/addMedicineForm" className="nav-link">Add Medicine</Link>
                </li>
                <li className="nav-item">
                  <Link to="/showAllUser" className="nav-link">User List</Link>
                </li>
              </>
            )}

         
            {(role === 'ADMIN' || role === 'CUSTOMER') && (
              <>
                <li className="nav-item">
                  <Link to="/showAllMed" className="nav-link">Medicines</Link>
                </li>
                <li className="nav-item">
                  <Link to="/showAllOrder" className="nav-link">Orders</Link>
                </li>
                <li className="nav-item">
                  <Link to="/payment_history" className="nav-link">Payments</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>

   
      <div className="container mt-4">
        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;
