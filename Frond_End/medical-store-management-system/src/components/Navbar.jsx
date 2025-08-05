import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import navbar1 from '../images/Navbar1.jpg';
import navbar2 from '../images/Navbar2.jpg';

function Navbar() {
  const navigate = useNavigate();
  const userType = localStorage.getItem("userType");
  const isAuthenticated = localStorage.getItem("authenticated") === "true";

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      navigate("/login1");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg bg-info custom-navbar">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/home">
          <img src={navbar1} alt="logo" height={50} />
        </NavLink>

        <div className="collapse navbar-collapse justify-content-center">
          <ul className="navbar-nav mb-2 mb-lg-0">
            {isAuthenticated && (
              <>
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) => "nav-link" + (isActive ? " active fw-bold text-dark" : "")}
                    to="/home"
                  >
                    Home
                  </NavLink>
                </li>

                {userType === "ADMIN" && (
                  <>
                    <li className="nav-item">
                      <NavLink
                        className={({ isActive }) => "nav-link" + (isActive ? " active fw-bold text-dark" : "")}
                        to="/addUserForm"
                      >
                        Add User
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink
                        className={({ isActive }) => "nav-link" + (isActive ? " active fw-bold text-dark" : "")}
                        to="/addMedicineForm"
                      >
                        Add Medicine
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink
                        className={({ isActive }) => "nav-link" + (isActive ? " active fw-bold text-dark" : "")}
                        to="/showAllUser"
                      >
                        User List
                      </NavLink>
                    </li>
                  </>
                )}

                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) => "nav-link" + (isActive ? " active fw-bold text-dark" : "")}
                    to="/showAllMed"
                  >
                    Medicine List
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) => "nav-link" + (isActive ? " active fw-bold text-dark" : "")}
                    to="/showAllOrder"
                  >
                    Order History
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) => "nav-link" + (isActive ? " active fw-bold text-dark" : "")}
                    to="/payment_history"
                  >
                    Payment History
                  </NavLink>
                </li>

                <li className="nav-item">
                  <button className="btn btn-danger btn-sm mt-1 ms-2" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>

        <NavLink className="navbar-brand" to="/home">
          <img src={navbar2} alt="right logo" height={50} />
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
