
import { useState, useEffect } from "react";
import Sidebar from "../components/sidebar";
import UserDetailsHeader from "../components/userDetailsHeader";
import { useNavigate } from "react-router-dom";
import UserProfileCard from "../components/userProfileCard";
import DashboardTopbar from "../components/dashboardTopbar";
import "../styles/dashboardLayout.scss";
import PersonalInformation from "../components/personalInformation";
import UserDetailsTabs from "../components/userDetailsTabs";

const UserDetails = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("selectedUser") || "null");

  useEffect(() => {
    if (!user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, navigate]);

  if (!user) return null;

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
          <PersonalInformation details={user} />
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
