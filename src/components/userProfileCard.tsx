import { LuUserRound } from "react-icons/lu";
import { GoStarFill } from "react-icons/go";
import { FiStar } from "react-icons/fi";
import "../styles/userProfileCard.scss";

interface Props {
  user: any;
}

const UserProfileCard = ({ user }: Props) => {
  if (!user) return null;

  const renderStars = () => {
    const filled = user.tier || 1;

    return (
      <div className="stars">
        {[1, 2, 3].map((num) =>
          num <= filled ? (
            <GoStarFill key={num} className="filled" />
          ) : (
            <FiStar key={num} className="empty" />
          )
        )}
      </div>
    );
  };

  return (
    <div className="profile-card">
      {/* ICON + NAME */}
      <div className="user-main">
        <div className="avatar">
          <LuUserRound />
        </div>

        <div className="identity">
          <h3>{user.fullName}</h3>
          <p className="id">{user.id}</p>
        </div>
      </div>

      {/* TIER */}
      <div className="user-tier">
      <div className="tier">
        <p>User’s Tier</p>
        {renderStars()}
      </div>

      {/* SALARY + BANK */}
      <div className="salary">
        <h4>{user.salary}</h4>
        <p>{user.bank}</p>
      </div>
      </div>
    </div>
  );
};

export default UserProfileCard;
