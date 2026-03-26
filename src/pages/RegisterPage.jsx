import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const RegisterPage = () => {
  const { createUser, setUser, updateUser } = use(AuthContext);

  const [nameError, setNameError] = useState("");
  const navigate = useNavigate();
  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    if (name.length < 5) {
      setNameError("Name should be more than 5 characters");
      return;
    } else {
      setNameError("");
    }
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    // console.log(name, photo);
    // console.log({ name, photo, email, password });

    // console.log(e.target);

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
          })
          .catch((error) => {
            console.log(user, name, photo);
            alert(error);
            // setUser(user);
          });
          navigate('/')
      })
      .catch((error) => {
        // const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage);
      });
  };
  return (
    <div className="flex justify-center mt-5">
      <div className=" card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h1 className="font-semibold text-center text-2xl py-5">
          Register your account
        </h1>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset space-y-1">
            <label className="label font-semibold">Your Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Enter your name"
              required
            />

            <p className="text-red-500">{nameError}</p>

            <label className="label font-semibold">Photo URL</label>
            <input
              name="photo"
              type="url"
              className="input"
              placeholder="Enter your photo URL"
              required
            />

            <label className="label font-semibold">Email address</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Enter your email address"
              required
            />

            <label className="label font-semibold">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Enter you password"
              required
            />

            <div>
              <label className="flex items-center gap-2">
                {" "}
                <input type="checkbox" required />
                <p>
                  Accept{" "}
                  <span className="font-semibold">Terms & Conditions</span>
                </p>
              </label>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
