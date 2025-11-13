import React from 'react'

const Heroleft = () => {
  return (
    <div>
      <div className='w-1/2 pl-15 select-none'>
            <h1 className='text-7xl mb-7 font-bold'>YOUR FEET DESERVE THE BEST</h1>
            <p className='font-normal'>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES</p>
            <button className='mt-7 px-5 py-2 active:scale-97 text-white cursor-pointer bg-red-700 rounded'>Shop Now</button>
            <button className='px-5 py-2  text-black cursor-pointer bg-transparent border-1 ml-7 rounded'>Category</button>
            
                <p className='mt-7 font-light'>Also Available On</p>
                <div className='flex mt-3 gap-4 '>
            <img src="/Images/flipkart.png" alt="" />
            <img src="/Images/amazon.png" alt="" />
            </div>

        </div>
    </div>
  )
}

export default Heroleft
