import { FaLongArrowAltLeft } from "react-icons/fa";
import "../styles/userDetailsHeader.scss";

interface Props {
  onBack: () => void;
  onBlacklist: () => void;
  onActivate: () => void;
}

const UserDetailsHeader = ({ onBack, onBlacklist, onActivate }: Props) => {
  return (
    <div className="user-details-header">

      <button className="back" onClick={onBack}>
        <FaLongArrowAltLeft />
        <span>Back to Users</span>
      </button>

      <div className="top-row">
        <h2>User Details</h2>

        <div className="actions">
          <button className="blacklist" onClick={onBlacklist}>
            Blacklist User
          </button>

          <button className="activate" onClick={onActivate}>
            Activate User
          </button>
        </div>
      </div>

    </div>
  );
};

export default UserDetailsHeader;
