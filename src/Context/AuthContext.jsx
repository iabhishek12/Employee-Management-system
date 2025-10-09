import React, { useState ,createContext} from 'react'

export let AuthCOntextApi=createContext(null)
const AuthContext = ({children}) => {
  const [generatedOtp, setgeneratedOtp] = useState(0)
  const [UserOtp, setUserOtp] = useState(0)
  const [preregisteruserData, setpreregisteruserData] = useState(null);
  return <AuthCOntextApi.Provider value={{generatedOtp,setgeneratedOtp,UserOtp,setUserOtp,preregisteruserData, setpreregisteruserData}}>{children}</AuthCOntextApi.Provider>
}

export default AuthContext