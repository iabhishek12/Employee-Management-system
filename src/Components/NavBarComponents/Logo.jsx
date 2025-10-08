import React from 'react'
import { NavLink } from 'react-router-dom'

const Logo = () => {
  return (
    <picture>
      <NavLink to={"/"}>
      <img src="https://st4.depositphotos.com/11956860/28789/v/450/depositphotos_287891936-stock-illustration-illustration-icon-concept-sustainable-employee.jpg"
       alt="" className=' h-[60px] w-[60px] rounded-full'/>
      </NavLink>
    </picture>
  )
}

export default Logo