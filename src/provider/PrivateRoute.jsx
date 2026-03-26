import React, { use, useContext } from "react";
import AuthProvider, { AuthContext } from "./AuthProvider";
import { Navigate, useLocation } from "react-router";
import Loading from "../components/Loading";

const PrivateRoute = ({ children }) => {
  const { user, loading, setLoading } = use(AuthContext);
  //   console.log(user);
  const location=useLocation();
  console.log(location)
  const {pathname}=location;

  if (loading) {
    return (
    <div className="flex justify-center items-center min-h-screen">

   <Loading></Loading>
    </div>)
  }

  if (user && user?.email ) {
    return  children ;
  }

  return <Navigate state={pathname} to={"/auth/login"}></Navigate>;
};
export default PrivateRoute;
