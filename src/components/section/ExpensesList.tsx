import React from 'react'

const items = [
    {
        title: 'Food and Drinks',
        amount: '520.000',
        progress: 'w-1/4'
    },
    {
        title: 'Shopping',
        amount: '520.000',
        progress: 'w-1/5'
    },
    {
        title: 'Housing',
        amount: '520.000',
        progress: 'w-1/3'
    },
    {
        title: 'Transportation',
        amount: '520.000',
        progress: 'w-1/2'
    },
    {
        title: 'Vehicle',
        amount: '520.000',
        progress: 'w-1/5'
    },
]

function ExpensesList() {
  return (
    <div className="mb-18">
        {
            items.map((item, index) => (
                <div className='my-4' key={index}>
                    <div className='flex justify-between w-full mb-2'>
                        <h4>{item.title}</h4>
                        <p>{item.amount}</p>
                    </div>
                    <div className='relative'>
                        <div className='h-2 w-full bg-[#ECEFF5] rounded-[4px]'/>
                        <div className={`h-2 ${item.progress} absolute top-0 bg-[#31BA96] rounded-[4px]`}/>
                    </div>
                </div>
            ))
        }
    </div>
  )
}

export default ExpensesList