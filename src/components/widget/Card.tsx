import React from 'react'
import Image, { StaticImageData } from 'next/image'

interface cardInterface {
    item: {
        bg: string;
        icon: StaticImageData,
        title: string;
        time: string;
        desc: string;
        amount: string;
    }
}

const Card: React.FC<cardInterface> = ({item}) => {
  return (
    <div className='flex w-full justify-between items-center my-4'>
        <div>
            <div className={`h-[48px] w-[48px] ${item.bg} rounded-full flex justify-center`}>
                <Image src={item.icon} alt="grocery" width={16}/>
            </div>
        </div>
        <div className='w-full px-4'>
            <h4 className='text-2xl font-semibold'>{item.title}</h4>
            <p className='text-[#404852]/50'>{item.time} - {item.desc}</p>
        </div>
        <h4 className='text-2xl font-semibold'>{item.amount}</h4>
    </div>
  )
}

export default Card