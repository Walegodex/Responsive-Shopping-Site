import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const HeaderTop = () => {
  return (
    <div className='border-b border-gray-200 hidden sm:block'>
      <div className='container py-4'>
        <div className='flex justify-between items-center'>
            <div className=" lg: flex gap-1">
                <div className="header_top_icon_wrapper">
                  <FaFacebook />
                </div>
                <div className="header_top_icon_wrapper">
                  <FaXTwitter />
                </div>
                <div className="header_top_icon_wrapper">
                  <FaInstagram />
                </div>
                <div className="header_top_icon_wrapper">
                  <FaLinkedin />
                </div>
            </div>



            <div className='text-gray-500 text-[12px]'>
              <b>FREE SHIPING</b> THIS WEEK ORDER OVER -$55
            </div>


            <div className='flex gap-4'>
              <select name="currency" id="currency"
              className='text-gray-500 text-[12px] w-[70px]'>
                <option value="USD $">USD $</option>
                <option value="EURO #">EURO #</option>
                <option value="INR">INR</option>
              </select>

              <select 
              name="language" id="language"
              className='text-gray-500 text-[12px] w-[80px]'>
              <option value="English">English</option>
              <option value="French">French</option>
              </select>
            </div>
        </div>
      </div>
    </div>
  )
}

export default HeaderTop
