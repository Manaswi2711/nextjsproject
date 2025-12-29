import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <div className='flex gap-5 border border-2 border-dark m-2 p-2  bg-dark'>
        <Link href="/">Home</Link>
       <Link href="/aboutus">AboutUs</Link>
        <Link href="/contactus">ContactUs</Link>
        <Link href="/products">Products</Link>
    </div>
  )
}

export default Navbar
