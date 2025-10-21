import React from 'react'
import { Link } from 'react-router'
import { navItems } from '../constant/index'
const Navbar = () => {
  return (
    <div className='container '>
<div className=' mt-5 flex items-center justify-between'><img src="/logo.png" alt="logo" />
  <div className="flex">
          {navItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="block py-2 px-4 text-sm text-gray-700 hover:text-green-400 hover:bg-gray-100 font-semibold transition-all duration-100">
              {item.title}
            </a>
          ))}
      
    </div>

<div>    <button className='px-6 py-2 bg-black rounded-full text-white font-bold'>Order now</button></div>
</div>

    </div>
  )
}

export default Navbar
