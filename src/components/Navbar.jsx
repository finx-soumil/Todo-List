import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex justify-between px-3 py-2 bg-indigo-900 text-white">
        <span className='font-bold text-xl'>iTask</span>
        <ul className="flex gap-4 ">
            <li className='cursor-pointer hover:font-bold transition-all'>About</li>
            <li className='cursor-pointer hover:font-bold transition-all'>Your tasks</li>
            
        </ul>
    </nav>

  )
}

export default Navbar
