import React from 'react'
import { RiArrowRightLine } from "@remixicon/react";

const RightCardContent = (props) => {
  return (
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='h-8 w-8 rounded-full flex justify-center items-center bg-white text-xl font-semibold'>{props.id+1}</h2>
            <div>
                <p className='text-lg text-shadow-2xs leading-6 text-white mb-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quo molestiae repellendus fugit dicta neque quam?</p>
                <div className='flex justify-between'>
                    <button className='bg-blue-600 text-white font-medium px-4 py-1 rounded-full'>{props.tag}</button>
                    <button className='bg-blue-600 text-white font-medium px-2 py-2 rounded-full'><RiArrowRightLine /></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent
