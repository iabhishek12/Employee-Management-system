import React from 'react'
import { NavLink } from 'react-router-dom'
const Login = () => {
  return (
<section className='h-[90vh] w-[100vw] flex justify-center items-center '>
      <article className='h-[450px] w-[400px] bg-white rounder-md shadow-md rounded-lg flex flex-col justify-center'>
        <header><h1 className='text-[20px] font-semibold text-center'>Login</h1></header>
        <main>
          <form action="" className='flex flex-col px-6 py-4.5 gap-2'>
            <div className='flex flex-col gap-2 '>
              <label htmlFor="Username">Email</label>
              <input type="email"  className='border-2 border-[#eee] outline-0 rounded p-2'/>
            </div>
               <div className='flex flex-col gap-2'>
              <label htmlFor="Username">Password</label>
              <input type="password"  className='border-2 border-[#eee] outline-0 rounded p-2'/>
            </div>
             
          </form>
          <div className='px-5'>
            <button className='w-[100%] border-2 border-[#eee] p-2 rounded-full text-md font-semibold btn cursor-pointer'>Login</button>
          </div>
        </main>
         <footer className='m-3 cursor-pointer'>
          <NavLink to={"/register"}>Don't have an account ?</NavLink>
           <NavLink to={"/Forget_password"} className={'text-red-400'}>forget password</NavLink>
        </footer>
      </article>
    </section>
  )
}

export default Login