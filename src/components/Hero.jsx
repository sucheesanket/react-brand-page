import React from 'react'
import Heroleft from './Heroleft'
import Heroright from './Heroright'

const Hero = () => {
  return (
    <div className='flex p-10 '>
      
        <Heroleft />
        <Heroright/>
        
      
    </div>
  )
}

export default Hero
