import React, { useContext, useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AuthCOntextApi } from '../../Context/AuthContext'

const AuthMenu = () => {
  
  let {isAuthuser, setisAuthuser}=useContext(AuthCOntextApi)
   let [localId, setLocaId] = useState(null);
   useEffect(() => {
    setLocaId(window.localStorage.getItem("USERID"));
  }, []);

  let logout = () => {
    setLocaId(null);
    window.localStorage.clear();
    window.location.assign("/");
  };
  return (
<ul className="flex gap-1 items-center ">
      {isAuthuser || localId != null ? (
        <>
          <li>
            <NavLink to={"/login"}>
              {" "}
              <img
                src={isAuthuser?.userImage}
                alt=""
                className="h-[50px] w-[50px] rounded-full "
              />{" "}
            </NavLink>
          </li>
          <li>
            <NavLink onClick={logout}>Logout</NavLink>
          </li>
        </>
      ) : (
        <>
          <li>
            <NavLink to={"/login"}>Login</NavLink>
          </li>
          /
          <li>
            <NavLink to={"/register"}>Register</NavLink>
          </li>
        </>
      )}
   </ul>
  )
}

export default AuthMenu