import {  Routes, Route } from "react-router-dom";
import LoginPage from '../components/login/LoginPage'
import SignUpPage from '../components/signup/SignUpPage'
import CustomerDashboard from "../page/CustomerDashboard";
import AdminDashboard from "../page/AdminDashboard";
import RestaurantDashboard from "../page/RestaurantDashboard";
import DashboardLayout from "../layouts/DashboardLayout";
import BrowseRestaurants from "../page/BrowseRestaurants";
import CartPage from "../page/CartPage";

const AppRoutes = () => {
  return (
    
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LoginPage/>} />
            <Route path="/login" element={<LoginPage/>} />
            <Route path="/signup" element={<SignUpPage/>} />
            <Route element={<DashboardLayout />}>
                <Route path="/customer/dashboard" element={<CustomerDashboard/>}/>
                <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
                <Route path="/restaurant/dashboard" element ={<RestaurantDashboard/>}/>
                <Route path="/customer/browse-restaurant" element={<BrowseRestaurants />}/>
                <Route path="/customer/cart-page" element ={<CartPage/>}/>
            </Route>
            
        </Routes>
    
  )
}

export default AppRoutes