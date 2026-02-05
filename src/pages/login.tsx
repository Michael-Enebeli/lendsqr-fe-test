import { useState } from "react";
import "../styles/Login.scss";
import { useNavigate } from "react-router-dom";
import { validateLogin } from "../utils/login/loginValidation";
import type { LoginErrors } from "../utils/login/loginValidation";
import { togglePasswordVisibility } from "../utils/login/togglePassword";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const navigate = useNavigate();


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();  
    const result = validateLogin(email, password);
    setErrors(result);

    // If no errors → continue login
    if (Object.keys(result).length === 0) {
      navigate("/dashboard");
    }
  };

  // Clear errors as user types
  const handleEmailChange = (value: string) => {
    setEmail(value);
    setErrors((prev) => ({ ...prev, email: undefined }));
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setErrors((prev) => ({ ...prev, password: undefined }));
  };

  return (
    <div className="login-container">
      {/* LOGO */}
      <div className="logo">
        <img src="/images/logo.png" alt="Lendsqr Logo" />
      </div>

      <div className="login-content">
        {/* FORM SECTION */}
        <div className="login-box">
          <h1>Welcome!</h1>
          <p>Enter details to login.</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
              />
              {errors.email && (
                <small className="error">{errors.email}</small>
              )}
            </div>

            <div className="input-group password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
              />


              {errors.password && (
                <small className="error">{errors.password}</small>
              )}

              <span
                className="toggle-btn"
                onClick={() =>
                  togglePasswordVisibility(showPassword, setShowPassword)
                }
              >
                {showPassword ? "HIDE" : "SHOW"}
              </span>
            </div>


            <a href="#" className="forgot-password">
              FORGOT PASSWORD?
            </a>

            <button className="login-btn">
              LOG IN
            </button>
          </form>
        </div>

        {/* SIDE IMAGE */}
        <div className="login-image">
          <img src="/images/login.png" alt="Login illustration" />
        </div>
      </div>
    </div>
  );
};

export default Login;
