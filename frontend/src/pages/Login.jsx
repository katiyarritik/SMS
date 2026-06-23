import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      username: "",
      password: ""
    });

  const handleSubmit = async (e) => {

    e.preventDefault();

    const res =
      await API.post(
        "/auth/login",
        formData
      );

    localStorage.setItem(
      "token",
      res.data.token
    );

    navigate("/dashboard");
  };

  return (
    <div className="container">

      <div className="card">

        <h1>Login</h1>

        <form
          onSubmit={handleSubmit}
          className="form-group"
        >

          <input
            placeholder="Username"
            value={formData.username}
            onChange={(e) =>
              setFormData({
                ...formData,
                username: e.target.value
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({
                ...formData,
                password: e.target.value
              })
            }
          />

          <button
            className="btn btn-primary"
            type="submit"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;