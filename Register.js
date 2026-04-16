import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Register() {

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function registerUser() {

    if (email === "" || password === "") {
      setError("Please fill all fields");
      return;
    }

    const success = register(email, password);
    if (!success) {
      setError("Email already exists");
      return;
    }

    navigate("/home");

  }

  return (

    <div className="container mt-5" style={{ maxWidth: "400px" }}>

      <h2 className="text-center">Create Account</h2>

      <input
        className="form-control mt-3"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="form-control mt-3"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="btn btn-warning w-100 mt-3"
        onClick={registerUser}
      >
        Sign Up
      </button>
      {error && <div className="alert alert-danger mt-3">{error}</div>}

    </div>

  );
}

export default Register;