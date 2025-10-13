import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
const ResetPassword = () => {
  const [resetdata, setresetdata] = useState(null)
  return (
<section className='h-[90vh] w-[100vw] flex justify-center items-center '>
      <article className='h-[450px] w-[400px] bg-white rounder-md shadow-md rounded-lg flex flex-col justify-center'>
        <header><h1 className='text-[20px] font-semibold text-center'>Reset Password</h1></header>
        <main>
          <form action="" className='flex flex-col px-6 py-4.5 gap-2'>
            <div className='flex flex-col gap-2 '>
              <label htmlFor="Username">Email</label>
              <input type="email"  className='border-2 border-[#eee] outline-0 rounded p-2'/>
            </div>
             
          </form>
          <div className='px-5'>
            <button className='w-[100%] border-2 border-[#eee] p-2 rounded-full text-md font-semibold btn cursor-pointer'>Reset password</button>
          </div>
        </main>
         <footer className='m-3 cursor-pointer flex gap-3'>
          <NavLink to={"/login"}>Already know password!</NavLink>
           <NavLink to={"/register"} className={'text-red-400'}>Don't have an account</NavLink>
        </footer>
      </article>
    </section>
  )
}

export default ResetPassword;