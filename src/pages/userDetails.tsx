
import { useState } from "react";
import Sidebar from "../components/sidebar";
import UserDetailsContent from "../components/userDetailsContent";
import UserDetailsHeader from "../components/userDetailsHeader";
import { useNavigate } from "react-router-dom";
import UserProfileCard from "../components/userProfileCard";
import DashboardTopbar from "../components/dashboardTopbar";
import "../styles/dashboardLayout.scss";
import UserDetailsTabs from "../components/userDetailsTabs";


const UserDetails = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("selectedUser") || "null");

  if (!user) return <p>No user selected</p>;

  return (
    <div className="dashboard-layout">
      <Sidebar open={open} close={() => setOpen(false)} />
      <div className="dashboard-right">

        <DashboardTopbar toggle={() => setOpen(!open)} />
        <UserDetailsHeader
          onBack={() => navigate("/dashboard")}
          onBlacklist={() => alert("Blacklist user")}
          onActivate={() => alert("Activate user")}
        />

        <div className="dashboard-main">
          <UserProfileCard user={user} />
          <UserDetailsTabs />
          <UserDetailsContent />
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
