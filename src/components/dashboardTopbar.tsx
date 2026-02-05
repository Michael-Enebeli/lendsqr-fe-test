import { FiSearch, FiMenu } from "react-icons/fi";
import "../styles/dashboardTopbar.scss";
import { IoMdNotificationsOutline } from "react-icons/io";

interface Props {
  toggle: () => void;
}

const DashboardTopbar = ({ toggle }: Props) => {
  return (
    <>
      {/* ===== TOP ROW ===== */}
      <div className="topbar">

        {/* DESKTOP SEARCH */}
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

          {/* HAMBURGER LAST */}
          <FiMenu className="hamburger" onClick={toggle} />
        </div>

      </div>

      {/* ===== MOBILE ONLY SEARCH (NEW ONE) ===== */}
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
