import React from 'react'

const Navbar = () => {
  return (
    <div className='select-none'>
      <nav className='flex items-center justify-between py-5 px-20 '>
        <img src="/Images/brand_logo.png" alt="" />
        <div className='flex gap-6 uppercase font-medium'>
            <a href="#">menu</a>
            <a href="#">location</a>
            <a href="#">about</a>
            <a href="#">contact</a>
        </div>
        <button className='px-5 py-2 cursor-pointer active:scale-98 text-white bg-red-700 rounded'>Login</button>
      </nav>
    </div>
  )
}

export default Navbar
