import React, { use, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const LoginPage = () => {
  const navigate = useNavigate();
  const { signIn } = use(AuthContext);

  const [error,setError]=useState("");

  
  const location = useLocation();
  console.log(location.state);

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log({email,password})
    signIn(email, password)
      .then((result) => {
        const user = result.user;
        navigate(`${location.state?location.state:'/'}`)
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setError(errorMessage);
      });
  };
  return (
    <div className="flex justify-center mt-10">
      <div className=" card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h1 className="font-semibold text-center text-2xl py-5">
          Login your account
        </h1>
        <div className="card-body">
          <form onSubmit={handleLogin} className="fieldset">
            <label className="label font-semibold">Email address</label>
            <input
              type="email"
              className="input"
              name="email"
              placeholder="Enter your email address"
              required
            />
            <label className="label font-semibold">Password</label>
            <input
              type="password"
              className="input"
              name="password"
              placeholder="Enter you password"
              required
            />
            <div>
              <a className="link link-hover">Forgot password?</a>

              <p>{error && <p className="text-red-500">error</p>}</p>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">
              Login
            </button>
            <p>
              Don't Have An Account?{" "}
              <Link to="/auth/register" className="text-red-500">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
