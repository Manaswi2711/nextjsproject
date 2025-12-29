import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <div className='flex gap-5 border border-2 border-dark  p-2  bg-black text-white'>
        <Link href="/">Home</Link>
       <Link href="/aboutus">AboutUs</Link>
        <Link href="/contactus">ContactUs</Link>
        <Link href="/products">Products</Link>
    </div>
  )
}

export default Navbar
