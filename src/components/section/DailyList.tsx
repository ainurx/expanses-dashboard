import React from 'react'
import Image from 'next/image'

import Card from "@/components/widget/Card";
import MoreIcon from '../../../public/svg/more.svg'

import GroceryIcon from '../../../public/svg/grocery.svg'
import TransportationIcon from '../../../public/svg/transportation.svg'
import Housing from '../../../public/svg/housing.svg'
import FoodnDrinkIcon from '../../../public/svg/foodndrink.svg'
import EntertainmentIcon from '../../../public/svg/entertainment.svg'

const items = [
    {
        date: 'Today',
        items: [
            {
                bg: 'bg-[#32A7E2]',
                icon: GroceryIcon,
                title: 'Grocery',
                time: '5:12 pm',
                desc: 'Belanja di pasar',
                amount: '-326.800'
            },
            {
                bg: 'bg-[#B548C6]',
                icon: TransportationIcon,
                title: 'Transportation',
                time: '5:12 pm',
                desc: 'Naik bus umum',
                amount: '-15.000'
            },
            {
                bg: 'bg-[#FF8700]',
                icon: Housing,
                title: 'Housing',
                time: '5:12 pm',
                desc: 'Bayar Listrik',
                amount: '-185.750'
            }
        ]
    },
    {
        date: 'Monday, 23 March 2020',
        items: [
            {
                bg: 'bg-[#DC3434]',
                icon: FoodnDrinkIcon,
                title: 'Food and Drink',
                time: '5:12 pm',
                desc: 'Makan Steak',
                amount: '-156.000'
            },
            {
                bg: 'bg-[#4BA83D]',
                icon: EntertainmentIcon,
                title: 'Entertainment',
                time: '5:12 pm',
                desc: 'Nonton Bioskop',
                amount: '-35.200'
            }
        ]
    }
]

function DailyList() {
  return (
    <div className="py-8 px-16 w-full">
        <h1 className="text-4xl font-semibold">Expenses</h1>
        <p className="text-[#101010]/50 mt-4">01 - 25 March, 2020</p>
        {
            items.map((item, index) => (
                <React.Fragment key={index}> 
                    <div className="flex border-b-[1px] border-[#DEDEDE] w-full justify-between mt-14 pb-2">
                        <h4 className="text-[20px] font-semibold">{item.date}</h4>
                        <Image src={MoreIcon} alt="more" className='cursor-pointer'/>
                    </div>
                    {
                        item.items.map((i, indexItem)=>(
                            <Card key={indexItem} item={i}/>
                        ))
                    }
                </React.Fragment>
            ))
        }
        {/* <div className="flex border-b-[1px] border-[#DEDEDE] w-full justify-between mt-14 pb-2">
            <h4 className="text-[20px] font-semibold">Monday, 23 March 2020</h4>
            <Image src={MoreIcon} alt="more"/>
        </div> */}
    </div>
  )
}

export default DailyList