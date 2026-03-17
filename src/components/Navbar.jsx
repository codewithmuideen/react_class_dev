import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import images from '../constants/image'
export default function Navbar() {
    const [open, setOpen] = useState(false)
    
    const links = [
        {name: "Home", path:"/"},
        {name: "About", path:"/about"},
        {name: "Services", path:"/service"},
        {name: "Subscribe", path:"/subscribe"},
        {name: "FAQ", path:"/faq"},
        {name: "Contact", path:"/contact"},
    ]
  return (
    <nav className='bg-white shadow-md fixed w-full z-50'>
      <div className='max-w-7xl mx-auto flex justify-between items-center p-4'>
      <Link to="/">
      <img src = {images.logo} alt="Company Logo" className='h-10 w-auto' />
      </Link>
     <div className="hidden md:flex gap-6">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="hover:text-green-600"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
