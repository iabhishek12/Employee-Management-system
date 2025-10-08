import React, { useState ,createContext} from 'react'

export let AuthCOntextApi=createContext(null)
const AuthContext = ({children}) => {
  const [generatedOtp, setgeneratedOtp] = useState(null)
  const [UserOtp, setUserOtp] = useState(null)
  return <AuthCOntextApi.Provider value={{generatedOtp,setgeneratedOtp,UserOtp,setUserOtp}}>{children}</AuthCOntextApi.Provider>
}

export default AuthContext