import React from 'react'
import Logo from './Logo'
import Searchbar from './Searchbar'
import NavMenu from './NavMenu'
import AuthMenu from './AuthMenu'
export const NavBarMainContainer = () => {
  return (
    <section className='h-[70px] w-[100vw]  bg-white shadow-md'>
    <nav className='h-[100%] w-[95%] m-auto  flex justify-between items-center'>
      <Logo/>
      <Searchbar/>
      <NavMenu/>
      <AuthMenu/>
    </nav>
    </section>
  )
}
