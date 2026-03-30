import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar/Sidebar";

function DashboardLayout() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Outlet />   
      </div>
    </div>
  );
}

export default DashboardLayout;