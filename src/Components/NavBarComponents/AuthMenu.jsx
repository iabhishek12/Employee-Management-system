import React from 'react'
import { NavLink } from 'react-router-dom'

const AuthMenu = () => {
  return (
   <ul className='flex gap-1'>
    <li><NavLink to={"/login"}>Login</NavLink></li>
    <li>/</li>
     <li><NavLink to={"/register"}>Register</NavLink></li>
   </ul>
  )
}

export default AuthMenu