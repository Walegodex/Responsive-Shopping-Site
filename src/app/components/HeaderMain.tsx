import React from 'react'
import { CiSearch } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";

const HeaderMain = () => {
  return (
    <div className='border-b border-gray-200 py-6 lg:flex'>
      <div className='container sm:flex justify-between items-center'>
        <div className='font-bold text-4xl text-center pb-4 sm:pb-0 text-black ml-12'>LOGO</div>
      </div>

      <div className='w-full sm:w-[300px] md:w-[200%] relative mr-14'>
        <input className='border-gray-200 border p-2 px-4 rounded-lg w-full' 
        type="text" placeholder='Enter any product name...'/>
        <CiSearch className='absolute right-0 top-0 mr-3 mt-3  text-gray-400 size={20}' />
      </div>

      <div className='hidden lg:flex gap-3 text-gray-500 text-[30px] mr-4 items-center'>
        <CiUser />

        <div className='relative'>
         <CiHeart />
         <div className='bg-red-600 rounded-full absolute top-0 right-0 w-[18px] h-[18px]
         text-[12px] text-white grid place-items-center translate-x-1 -translate-y-1'>
          0
         </div>
        </div>

         <div className='relative'>
         <HiOutlineShoppingBag />
         <div className='bg-red-600 rounded-full absolute top-0 right-0 w-[18px] h-[18px]
         text-[12px] text-white grid place-items-center translate-x-1 -translate-y-1'>
          0
         </div>
        </div>
      </div>
    </div>
  )
}

export default HeaderMain
