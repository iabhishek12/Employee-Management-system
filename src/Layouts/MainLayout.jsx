import React from 'react'
import { NavBarMainContainer } from '../Components/NavBarComponents/NavBarMainContainer'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const MainLayput = () => {
  return (
  <section>
    <Toaster/>
<NavBarMainContainer/>
<Outlet/>
  </section>
  )
}

export default MainLayput