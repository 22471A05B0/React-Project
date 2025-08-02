import React, { useState,useEffect } from "react";
import axios from "axios";
import "./SignUp.css";

const SignUp = ({ onRegister }) => {
  useEffect(() => {
      // Scroll to top of the page on component mount
      window.scrollTo(0, 0);
    }, []);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    repeatPassword: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    let formErrors = {};

    if (!formData.username.trim()) {
      formErrors.username = "Username is required.";
    } else if (formData.username.trim().length <= 6) {
      formErrors.username = "Username must be greater than 6 characters.";
    }

    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      formErrors.email = "Valid email is required.";
    }

    
    

    if (!formData.password) {
      formErrors.password = "Password is required.";
    } else if (formData.password.trim().length <= 6) {
      formErrors.password = "Password must be at least 6 characters.";
    }

    if (formData.password !== formData.repeatPassword) {
      formErrors.repeatPassword = "Passwords do not match.";
    }

    

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
         await axios.post("http://localhost:3001/Table", formData);
        setFormData({
          username: "",
          email: "",
          password: "",
          repeatPassword: "",
          
        });
        onRegister();
        alert(`Registration Successful! Welcome, ${formData.username}.`);

        // Pass the registered user data to the parent or context
        // onRegister(response.data);
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("There is and error registring.Please try again.");
      }
    }
  };

  return (
    <div className="signup-container" style={{ border: "2px solid rgb(4, 195, 248)" }}>
     
      <form className="register-form" onSubmit={handleSubmit} style={{ border: "none" }}>
        <h2 className="h111">Sign Up</h2>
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
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          {errors.email && <p className="error">{errors.email}</p>}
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
        <div>
          <label>
            Re-Enter Password
            <input
              type="password"
              name="repeatPassword"
              value={formData.repeatPassword}
              onChange={handleChange}
            />
          </label>
          {errors.repeatPassword && <p className="error">{errors.repeatPassword}</p>}
        </div>

        <p className="999" style={{ fontFamily: "cursive" }}>
          If you already have an account? <a href="./Signin" style={{ fontFamily: "cursive" }}>Sign In</a>
        </p>
        <button type="submit">Register Now</button>
      </form>
    </div>
  );
};

export default SignUp;