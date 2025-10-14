import axios from "axios";
import React, { useState, createContext, useEffect } from "react";

export let AuthCOntextApi = createContext(null);
const AuthContext = ({ children }) => {
  const [generatedOtp, setgeneratedOtp] = useState(0);
  const [UserOtp, setUserOtp] = useState(0);
  const [preregisteruserData, setpreregisteruserData] = useState(null);
  const [allUsers, setallUsers] = useState(null);
  const [whichvalidation, setwhichvalidation] = useState(null);
  const [resetemail, setresetemail] = useState(null);
  const [isAuthuser, setisAuthuser] = useState(null);

  let allUsersfromdb = async () => {
    let { data } = await axios.get("http://localhost:5000/users");
    setallUsers(data);
  };
  useEffect(() => {
    allUsersfromdb();
  }, []);

  useEffect(() => {
    if (window.localStorage.getItem("USERID")) {
      console.log("inside");

      setisAuthuser(
        allUsers?.find((el, ind) => {
          console.log(el);
          console.log(window.localStorage.getItem("USERID"));

          return el.id == window.localStorage.getItem("USERID");
        })
      );
    }
  }, [allUsers]);
  console.log("all users ", allUsers);

  console.log(isAuthuser);

  return (
    <AuthCOntextApi.Provider
      value={{
        generatedOtp,
        setgeneratedOtp,
        UserOtp,
        setUserOtp,
        preregisteruserData,
        setpreregisteruserData,
        allUsers,
        whichvalidation,
        setwhichvalidation,
        resetemail,
        setresetemail,
        isAuthuser,
        setisAuthuser,
      }}
    >
      {children}
    </AuthCOntextApi.Provider>
  );
};

export default AuthContext;
