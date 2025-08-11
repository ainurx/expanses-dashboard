import React from 'react'
import Image from 'next/image'

import TipsBox from '../../../public/img/tips-box.png'
import TipsFlower from '../../../public/img/tips-flower.png'

function TipsCard() {
  return (
    <div className='bg-[#EDF0F6] rounded-2xl p-8'>
        <div className='flex w-full justify-between -mt-12 mb-6'>
            <Image src={TipsBox} alt="tips"/>
            <Image src={TipsFlower} alt="tips"/>
        </div>
        <h3 className='font-semibold text-[16px]'>Save more money</h3>
        <p className='text-[#404852]/70 whitespace-pre'>
            eiusmod tempor incididunt ut {'\n'} 
            labore et dolore magna aliqua.{'\n'}
            Ut enim ad minim
        </p>
        <button className='bg-black text-white font-semibold w-full py-2 rounded-[8px] mt-6 cursor-pointer'>VIEW TIPS</button>
    </div>
  )
}

export default TipsCard