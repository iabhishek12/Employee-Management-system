import React, { useContext } from "react";
import { Navigate, NavLink } from "react-router-dom";
import { AuthCOntextApi } from "../Context/AuthContext";

const PublicRoutes = ({ children }) => {
  let { isAuthuser } = useContext(AuthCOntextApi);
  // console.log("authuser from publicroutes",isAuthUser)
  if (isAuthuser != null) {
    <Navigate to={"/"} />;
  } else {
    return <>{children}</>;
  }
};

export default PublicRoutes;
