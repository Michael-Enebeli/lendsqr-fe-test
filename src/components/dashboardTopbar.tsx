import { FiSearch, FiMenu } from "react-icons/fi";
import "../styles/dashboardTopbar.scss";
import { IoMdNotificationsOutline } from "react-icons/io";

interface Props {
  toggle: () => void;
}

const DashboardTopbar = ({ toggle }: Props) => {
  return (
    <>
      <div className="topbar">
        <div className="search-bar desktop-search">
          <input placeholder="Search for anything" />
          <div className="search-icon">
            <FiSearch />
          </div>
        </div>

        <div className="right-section">
          <span className="docs">Docs</span>
         <IoMdNotificationsOutline className="bell" />

          <div className="profile">
            <img src="/images/profile.png" alt="profile" />
            <span>Adedeji
            <i className="fa fa-caret-down"></i>
            </span>
          </div>

          <FiMenu className="hamburger" onClick={toggle} />
        </div>
      </div>
      
      <div className="mobile-search">
        <input placeholder="Search for anything" />
        <div className="search-icon">
          <FiSearch />
        </div>
      </div>
    </>
  );
};

export default DashboardTopbar;
