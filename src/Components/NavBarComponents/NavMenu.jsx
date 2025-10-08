import React from 'react'
import { NavLink } from 'react-router-dom'

const NavMenu = () => {
  return (
    <ul className='flex gap-4'>
      <li>
        <NavLink to={"/"}>Home </NavLink>
      </li>
      <li>
        <NavLink to={"/contact"}>Contact us </NavLink>
      </li>
      <li>
        <NavLink to={"/services"}>services </NavLink>
      </li>
    </ul>
  )
}

export default NavMenu