import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const host = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function Signup() {
  const [credentials, setCredentials] = useState({ name: "", email: "", password: "", cpassword: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (credentials.password !== credentials.cpassword) {
      setError("Passwords do not match");
      return;
    }

    const { name, email, password } = credentials;
    const response = await fetch(`${host}/api/auth/createuser`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const json = await response.json();

    if (json.authtoken) {
      localStorage.setItem('token', json.authtoken);
      navigate("/");
    } else if (json.errors) {
      setError(json.errors.map((err) => err.msg).join(", "));
    } else {
      setError(json.error || "Signup failed");
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div className="container my-4" style={{ maxWidth: '450px' }}>
      <h2 className="mb-3">Create an account</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input type="text" className="form-control" id="name" name="name"
            value={credentials.name} onChange={onChange} required minLength={3} />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" className="form-control" id="email" name="email"
            value={credentials.email} onChange={onChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" id="password" name="password"
            value={credentials.password} onChange={onChange} required minLength={5} />
        </div>
        <div className="mb-3">
          <label htmlFor="cpassword" className="form-label">Confirm Password</label>
          <input type="password" className="form-control" id="cpassword" name="cpassword"
            value={credentials.cpassword} onChange={onChange} required minLength={5} />
        </div>
        <button type="submit" className="btn btn-primary w-100">Sign Up</button>
      </form>
      <p className="mt-3 text-center">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}