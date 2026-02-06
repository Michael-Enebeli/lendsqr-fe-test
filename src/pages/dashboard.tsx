import { useState } from "react";
import Sidebar from "../components/sidebar";
import UsersTable from "../components/usersTable";
import DashboardTopbar from "../components/dashboardTopbar";
import "../styles/dashboardLayout.scss";
import DashboardCards from "../components/dashboardCards";


const Dashboard = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <Sidebar open={open} close={() => setOpen(false)} />

      {/* RIGHT SIDE */}
      <div className="dashboard-right">

        <DashboardTopbar toggle={() => setOpen(!open)} />

        <div className="dashboard-main">
          <DashboardCards />
          <UsersTable />
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
