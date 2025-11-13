
import clsx from 'clsx'
import React from 'react'
import Image from 'next/image'

const StatCard = ({type,count,label,icons}:{type:"pending"|"cancelled"|"appointments",count:number,icons:string,label:string}) => {
  return (
    <div className={clsx('stat-card',{
        'bg-appointments':type==='appointments',
        'bg-pending':type==='pending',
        'bg-cancelled':type==='cancelled'
    })}>
      <div className='flex items-center gap-4'>
       <Image 
       src={icons}
       height={32}
       width={32}
       alt={label}
       className='size-8 w-fit'
       />
       <h2 className='text-[32px] font-bold'>{count} </h2>
      </div>
      <p className='text-14-regular'>{label}</p>
    </div>
  )
}

export default StatCard
