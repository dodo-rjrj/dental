import React, { useState } from "react";
import "./DentalAuth.css";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import dentistImg from "../assets/image.png";
import { User, Lock, Mail, Building2 } from "lucide-react";

export default function DentalAuth() {
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const success = login(username, password);
    success ? navigate("/app") : setError("Invalid credentials");
  };

  return (
    <div className="auth-page">
      <div className={`auth-container ${!isLogin ? "active-register" : ""}`}>

        {/* FORM SIDE */}
        <div className="form-container">

          {/* LOGIN */}
          <div className="form-content login-form">

            {/* ✅ LOGO (now works) */}
            <img src={dentistImg} alt="Dental logo" className="auth-logo" />

            <h2 className="form-title">Login</h2>
            {error && <p className="auth-error">{error}</p>}

            <div className="input-group">
              <User className="input-icon" />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="input-group">
              <Lock className="input-icon" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button className="submit-btn" onClick={handleLogin}>
              Login
            </button>
          </div>

          {/* REGISTER */}
          <div className="form-content register-form">
            <h2 className="form-title">Register</h2>

            <div className="input-group">
              <User className="input-icon" />
              <input type="text" placeholder="Full Name" />
            </div>

            <div className="input-group">
              <Building2 className="input-icon" />
              <input type="text" placeholder="Clinic Name" />
            </div>

            <div className="input-group">
              <Mail className="input-icon" />
              <input type="email" placeholder="Email" />
            </div>

            <div className="input-group">
              <Lock className="input-icon" />
              <input type="password" placeholder="Password" />
            </div>

            <button className="submit-btn">Register</button>
          </div>
        </div>

        {/* OVERLAY */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Welcome Back!</h1>
              <p>Already have an account ?</p>
              <button className="ghost-btn" onClick={() => setIsLogin(true)}>
                Login
              </button>
            </div>

            <div className="overlay-panel overlay-right">
              <h1>Hello, Welcome!</h1>
              <p>Dont't have an account ?</p>
              <button className="ghost-btn" onClick={() => setIsLogin(false)}>
               REGISTER
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
