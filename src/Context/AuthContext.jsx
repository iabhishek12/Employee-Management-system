import axios from 'axios'
import React, { useState ,createContext, useEffect} from 'react'

export let AuthCOntextApi=createContext(null)
const AuthContext = ({children}) => {
  const [generatedOtp, setgeneratedOtp] = useState(0)
  const [UserOtp, setUserOtp] = useState(0)
  const [preregisteruserData, setpreregisteruserData] = useState(null);
  const [allUsers, setallUsers] = useState(null)
  const [whichvalidation, setwhichvalidation] = useState(null);

 let allUsersfromdb =async()=>{
let {data}=await axios.get("http://localhost:5000/users")
setallUsers(data)
 }
 useEffect(() => {
   allUsersfromdb();
 }, []);
 
  return <AuthCOntextApi.Provider value={{generatedOtp,setgeneratedOtp,UserOtp,setUserOtp,preregisteruserData, setpreregisteruserData ,allUsers,whichvalidation, setwhichvalidation}}>{children}</AuthCOntextApi.Provider>
}

export default AuthContext