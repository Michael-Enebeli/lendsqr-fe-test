import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface UserDetails {
  fullName: string;
  phoneNumber: string;
  email: string;
  bvn: string;
  gender: string;
  maritalStatus: string;
  children: string;
  typeOfResidence: string;

  educationLevel: string;
  employmentStatus: string;
  sectorOfEmployment: string;
  durationOfEmployment: string;
  officeEmail: string;
  monthlyIncome: string;
  loanRepayment: string;

  socials: {
    twitter: string;
    facebook: string;
    instagram: string;
  };

  guarantor: {
    fullName: string;
    phoneNumber: string;
    email: string;
    relationship: string;
  };
}

const UserDetailsContent = () => {
  const [user, setUser] = useState<UserDetails | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("selectedUser");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/users");
    }
  }, [navigate]);

  if (!user) return <p>Loading user details...</p>;

  return (
    <div className="user-details">
      <h2>Personal Information</h2>
      <p><strong>Full Name:</strong> {user.fullName}</p>
      <p><strong>Phone:</strong> {user.phoneNumber}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>BVN:</strong> {user.bvn}</p>
      <p><strong>Gender:</strong> {user.gender}</p>

      <h2>Education & Employment</h2>
      <p><strong>Education:</strong> {user.educationLevel}</p>
      <p><strong>Status:</strong> {user.employmentStatus}</p>
      <p><strong>Sector:</strong> {user.sectorOfEmployment}</p>

      <h2>Guarantor</h2>
      <p><strong>Name:</strong> {user.guarantor.fullName}</p>
      <p><strong>Phone:</strong> {user.guarantor.phoneNumber}</p>
    </div>
  );
};

export default UserDetailsContent;
