import { useState } from "react";
import "../styles/userDetailsTabs.scss";

const tabs = [
  "General Details",
  "Documents",
  "Bank Details",
  "Loans",
  "Savings",
  "App and System",
];

const UserDetailsTabs = () => {
  const [active, setActive] = useState("General Details");

  return (
    <div className="details-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={active === tab ? "active" : ""}
          onClick={() => setActive(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default UserDetailsTabs;
