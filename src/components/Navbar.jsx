import React, { use } from "react";
import { Link, NavLink } from "react-router";
import userpng from "../assets/user.png";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user,logOut} = use(AuthContext);

  const handleLogOut=()=>{
logOut().then(()=>{
  alert('you logged out successfully')
}).catch((error)=>{
  console.log(error)
})
  }
  return (
    <div className="flex justify-between m-5 items-center ">
      <div>{user && user.email}</div>
      <div className="ml-35 nav flex gap-3 text-accent text-lg">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="login-btn flex gap-3">
        <img className="rounded-full w-12" src={user? user.photoURL:userpng} alt="" />
        {user ? (
          <button onClick={handleLogOut} className="btn btn-primary p-5 font-semibold">
            Logout
          </button>
        ) : (
          <Link to="/auth/login" className="btn btn-primary p-5 font-semibold">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
