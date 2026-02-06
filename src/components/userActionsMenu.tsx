import { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BsThreeDotsVertical } from "react-icons/bs";
import "../styles/userActionsMenu.scss";
import { generateUserDetails } from "../utils/generateUserDetails";
import { FaRegEye } from "react-icons/fa6";
import { FiUserX } from "react-icons/fi";
import { FiUserCheck } from "react-icons/fi";

interface Props {
  user: any;
  isOpen: boolean;
  setActive: () => void;
  close: () => void;
}

const UserActionsMenu = ({ user, isOpen, setActive, close }: Props) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();

      setPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.left + window.scrollX - 100,
      });
    }
  }, [isOpen]);

  // Close when clicked outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !buttonRef.current?.contains(e.target as Node)
      ) {
        close();
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [close]);

  const handleViewUser = () => {

  // 1. Check if detailed version already exists
  const key = `user_${user.username}`;
  let savedDetails = localStorage.getItem(key);

  // 2. If NOT exist → generate it
  if (!savedDetails) {
    const newDetails = generateUserDetails(user);
    localStorage.setItem(key, JSON.stringify(newDetails));
    savedDetails = JSON.stringify(newDetails);
  }

  // 3. Store for details page
  localStorage.setItem("selectedUser", savedDetails);

  close();
  navigate("/users/details");
};

  const handleBlacklist = () => {
    close();
    alert(`User ${user.username} blacklisted`);
  };

  const handleActivate = () => {
    close();
    alert(`User ${user.username} activated`);
  };

  return (
    <div className="user-actions">
      <button className="actions" ref={buttonRef} onClick={setActive}>
        <BsThreeDotsVertical />
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          className="actions-menu"
          style={{
            position: "absolute",
            top: position.top,
            left: position.left,
            zIndex: 9999,
          }}
        >
          <button  onClick={handleViewUser}> <FaRegEye />View User</button>
          <button onClick={handleBlacklist}> <FiUserX />Blacklist User</button>
          <button onClick={handleActivate}> <FiUserCheck />Activate User</button>
        </div> 
      )}
    </div>
  );
};

export default UserActionsMenu;
