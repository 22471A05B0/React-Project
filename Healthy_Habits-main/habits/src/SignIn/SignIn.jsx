import React, { useState,useEffect} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./SignIn.css";

function SignIn() {
  useEffect(() => {
      // Scroll to top of the page on component mount
      window.scrollTo(0, 0);
    }, []);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    let formErrors = {};

    if (!formData.username.trim()) {
      formErrors.username = "Username is required.";
    }

    if (!formData.password.trim()) {
      formErrors.password = "Password is required.";
    }

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSignIn = async () => {
    if (validate()) {
      try {
        const response = await axios.post("http://localhost:3001/Signin", formData);
        if (response.status === 200) {
          // Successfully signed in
          navigate("/home");
        }
      } catch (error) {
        if (error.response && error.response.status === 401) {
          setServerError("Invalid email or password");
        } else {
          setServerError("Something went wrong. Please try again.");
        }
      }
    }
  };

  return (
    <div className="signin-container" style={{ border: "2px solid rgb(4, 195, 248)" }}>
      <form className="signin-form" style={{ border: "none" }}>
        <h2 className="h111">Sign In</h2>
        <div>
          <label>
            Username
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
            />
          </label>
          {errors.username && <p className="error">{errors.username}</p>}
        </div>
        <div>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </label>
          {errors.password && <p className="error">{errors.password}</p>}
        </div>
        {serverError && <p className="error">{serverError}</p>}
        <p className="999" style={{ fontFamily: "cursive" }}>
          Don't have an Account ? <a href="./SignUp" style={{ fontFamily: "cursive" }}>Sign Up</a>
        </p>
        <button type="button" onClick={handleSignIn}>Sign In</button>
      </form>
    </div>
  );
}

export default SignIn;
