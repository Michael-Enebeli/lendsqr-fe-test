import { useNavigate } from "react-router-dom";
import { TbLogout } from "react-icons/tb";
import "../styles/logout.scss";

const Logout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate("/", { replace: true });
    };

    return (
        <>
            <button className="logout" onClick={handleLogout}>
                <TbLogout className="logout-icon" />
                <span>Logout</span>
            </button>
            <small> v1.2.0 </small>
        </>
    );
};

export default Logout;
