import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const host = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function Login() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`${host}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const json = await response.json();

    if (json.authtoken) {
      localStorage.setItem('token', json.authtoken);   // save the token in the browser
      navigate("/");                                    // go to Home
    } else {
      setError(json.error || "Invalid credentials");
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div className="container my-4" style={{ maxWidth: '450px' }}>
      <h2 className="mb-3">Login to iNotebook</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" className="form-control" id="email" name="email"
            value={credentials.email} onChange={onChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" id="password" name="password"
            value={credentials.password} onChange={onChange} required />
        </div>
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
      <p className="mt-3 text-center">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </div>
  );
}