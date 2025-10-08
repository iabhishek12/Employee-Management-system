import React from 'react'
import { IoMdSearch } from 'react-icons/io'

const Searchbar = () => {
  return (
    <div className='h-[45px] w-[30%]  rounded-md relative'>
      <input type="search" className='border-2 border-[#eee] h-[100%] w-[100%] rounded-md p-5 outline-none text-[black]' placeholder='search here' />
      <span className='absolute right-[30px] top-[12px] text-[28px] text-[#aba6a6]'><IoMdSearch /></span>
    </div>
  )
}

export default Searchbar