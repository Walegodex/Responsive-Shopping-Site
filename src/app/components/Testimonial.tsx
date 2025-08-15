import React from 'react'
import Image from 'next/image'

const Testimonial = () => {
  return (
    <div className='flex'>
      <div className='container pt-16 pb-16 grid-cols-2'>
        <h2 className='font-medium text-2xl pb-4 text-center'>Testimonials</h2>
        <div className='grid lg:grid-cols-[300px,1fr] gap-4'>
          <div className='border border-gray-300 rounded-2xl  place-items-center p-6 lg:p-0 w-[250px] ml-130 bg-black bg-cover'>
            <div className='text-center flex flex-col items-center gap-1 '>
                <Image 
                className='rounded-full inline-block'
                src="/boss.jpg"
                width={80}
                height={80}
                alt='dp' 
                />
                <h2 className='text-gray-500 font-black text-[20px]'>Wale Gold</h2>
                <p>CEO & Founder Invision</p>
                <Image 
                className='inline-block py-2'
                src="/lapi.jpg"
                width={30}
                height={30}
                alt='quotes' />
                <p className='max-w-[200px] text-gray-500'>
                    Lorem ipsum, dolor sit amet consectetur 
                    adipisicing elit. Facere 
                </p>
            </div>
            </div>

     <div className='bg-red-600 bg-[url(/lapi.jpg)] bg-cover h-[500px] rounded-2xl
     grid place-items-center ml-20'>
      <div className='bg-[#ffffffab] min-w-[270px] sm:min-w-[300px] md:min-w-[500px]
      rounded-xl py-8 sm:px-8 px-2 grip place-items-center gap-3'>
        <button className='bg-black text-white p-2 rounded-md ml-40'>
          25% DISCOUNT
        </button>
        <h2 className='font-extrabold text-2xl text-[#272727]'>
          Summer Collection
        </h2>
        <p className='text-gray-500 text-[20px]'>
          Starting @ $20 <b>Shop Now</b>
        </p>
      </div>
     </div>

        </div>
      </div>
    </div>
  )
}

export default Testimonial
