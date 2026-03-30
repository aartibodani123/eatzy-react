import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./sidebar.css";
import logo from "../../assets/logo.png";

function Sidebar() {
  const role = localStorage.getItem("role");
  console.log("ROLE:", role);
  const navigate = useNavigate();

const handleLogout = async () => {
  try {
   await axios.post("http://localhost:8080/auth/logout");
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    
    delete axios.defaults.headers.common["Authorization"];

    navigate("/login", { replace: true });

  } catch (err) {
    console.error(err);
    alert("Logout failed");
  }
};

  return (
    <div className="sidebar fixed">
      <div className="title">
        <img src={logo} alt="Eatzy Logo" />
      </div>

      {/* ADMIN */}
      {role === "ADMIN" && (
        <>
          <Link to="/admin/pending-restaurants-page">
            <i className="fas fa-clock"></i> Pending Requests
          </Link>

          <Link to="/admin/customer-details">
            <i className="fas fa-users"></i> All Customers
          </Link>
        </>
      )}

      {/* OWNER */}
      {role === "RESTAURANT_OWNER" && (
        <>
          <Link to="/restaurant/menuManagement">
            <i className="fas fa-book-open"></i> Menu Management
          </Link>

          <Link to="/restaurant/add/details">
            <i className="fas fa-plus-circle"></i> Add Details
          </Link>

          <Link to="/restaurant/get/all/restaurants">
            <i className="fas fa-clipboard-list"></i> Manage Orders
          </Link>
        </>
      )}

      {/* CUSTOMER */}
      {role === "CUSTOMER" && (
        <>
          <Link to="/customer/browse-restaurant">
            <i className="fas fa-search"></i> Browse Restaurant
          </Link>

          <Link to="/customer/cart-page">
            <i className="fas fa-shopping-cart"></i> My Cart
          </Link>

          <Link to="/customer/orders">
            <i className="fas fa-truck"></i> Orders
          </Link>
        </>
      )}

      {/* Logout */}
      <div className="logoutBtn" onClick={handleLogout}>
        <i className="fas fa-sign-out-alt"></i> Logout
      </div>
    </div>
  );
}

export default Sidebar;