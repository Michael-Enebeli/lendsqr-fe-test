
import { FiChevronDown, FiBriefcase, FiFileText} from "react-icons/fi";
import { ImHome } from "react-icons/im";
import { HiUsers } from "react-icons/hi2";
import { FaUsers } from "react-icons/fa6";
import { TbMoneybag, TbPigMoney } from "react-icons/tb";
import { FaRegHandshake, FaHandHoldingUsd } from "react-icons/fa";
import { FaUserCheck, FaUserXmark } from "react-icons/fa6";
import { FaCoins, FaFan } from "react-icons/fa";
import { PiBankDuotone } from "react-icons/pi";
import { BsPhoneFlip } from "react-icons/bs";
import { FaUserGear } from "react-icons/fa6";
import { VscGraph } from "react-icons/vsc";
import { LuSettings2, LuCircleDivide } from "react-icons/lu";
import { TbReportSearch } from "react-icons/tb";
import "../styles/sidebar.scss";
import Logout from "./logout";

interface Props {
  open: boolean;
  close: () => void;
}

const Sidebar = ({ open, close }: Props) => {
  return (
    <>
      {open && <div className="sidebar-overlay" onClick={close}></div>}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="logo">
          <img src="/images/logo.png" alt="Logo" />
        </div>

        <ul className="menu">
          <li className="menu-item switch-org">
            <FiBriefcase className="icon-left" />
            <span>Switch Organization</span>
            <FiChevronDown className="icon-right" />
          </li>

          <li className="menu-item">
            <ImHome className="icon" />
            <span>Dashboard</span>
          </li>

 
          <li className="menu-section">CUSTOMERS</li>
          <li className="menu-item active">
            <HiUsers className="icon" />
            <span>Users</span>
          </li>

          <li className="menu-item">
            <FaUsers className="icon" />
            <span>Guarantors</span>
          </li>

          <li className="menu-item">
            <TbMoneybag className="icon" />
            <span>Loans</span>
          </li>

          <li className="menu-item">
            <FaRegHandshake className="icon" />
            <span>Decision Models</span>
          </li>

          <li className="menu-item">
            <TbPigMoney className="icon" />
            <span>Savings</span>
          </li>

          <li className="menu-item">
            <FaHandHoldingUsd className="icon" />
            <span>Loan Requests</span>
          </li>

          <li className="menu-item">
            <FaUserCheck className="icon" />
            <span>Whitelist</span>
          </li>

          <li className="menu-item">
            <FaUserXmark className="icon" />
            <span>Karma</span>
          </li>

          <li className="menu-section">BUSINESSES</li>
          <li className="menu-item">
            <FiBriefcase className="icon" />
            <span>Organization</span>
          </li>

          <li className="menu-item">
            <FaHandHoldingUsd className="icon" />
            <span>Loan Products</span>
          </li>

          <li className="menu-item">
            <PiBankDuotone className="icon" />
            <span>Savings Products</span>
          </li>

          <li className="menu-item">
            <FaCoins className="icon" />
            <span>Fees and Charges</span>
          </li>

          <li className="menu-item">
            <BsPhoneFlip className="icon" />
            <span>Transactions</span>
          </li>

          <li className="menu-item">
            <FaFan className="icon" />
            <span>Services</span>
          </li>

          <li className="menu-item">
            <FaUserGear className="icon" />
            <span>Service Account</span>
          </li>

          <li className="menu-item">
            <FiFileText className="icon" />
            <span>Settlements</span>
          </li>

          <li className="menu-item">
            <VscGraph className="icon" />
            <span>Reports</span>
          </li>

          <li className="menu-section">SETTINGS</li>
          <li className="menu-item">
            <LuSettings2 className="icon" />
            <span>Preferences</span>
          </li>

          <li className="menu-item">
            <LuCircleDivide className="icon" />
            <span>Fees and Pricing</span>
          </li>

          <li className="menu-item">
            <TbReportSearch className="icon" />
            <span>Audit Logs</span>
          </li>

        </ul>
        <Logout />
      </aside>
    </>
  );
};

export default Sidebar;
