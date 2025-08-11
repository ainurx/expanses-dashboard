import React from 'react'

import Image from 'next/image'

import UserImage from '../../../public/img/user-vira.jpg'

function Sidebar() {
  return (
    <div  className='p-16'>
      <div className='mb-42'>
        <div className='relative w-fit'>
          <Image src={UserImage} className='rounded-2xl aspect-square object-cover mb-6' width={80} alt="user"/>
          <p className='absolute top-0 right-[-16] -mt-4 rounded-full bg-[#DC3434] text-center font-semibold h-8 w-8 line text-white p-2 leading-none'>6</p>
        </div>
        <h1 className='text-4xl text-white font-semibold'>Viramelia</h1>
        <p className='text-[16px] text-white/60'>viramelia1999@gmail.com</p>
      </div>
      <nav>
          <ul>
              <li className='text-white/50 text-3xl my-8'>Dashboard</li>
              <li className='text-white text-3xl my-8'>Expenses</li>
              <li className='text-white/50 text-3xl my-8'>Wallets</li>
              <li className='text-white/50 text-3xl my-8'>Summary</li>
              <li className='text-white/50 text-3xl my-8'>Accounts</li>
              <li className='text-white/50 text-3xl my-8'>Settings</li>
          </ul>
      </nav>
    </div>
  )
}

export default Sidebar