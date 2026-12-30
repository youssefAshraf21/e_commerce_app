"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export default function Navbar() {
    const path = usePathname()
  return (
    <>
        <nav className='bg-green-400 py-2 rounded-full mt-4'>
            <div className='container flex items-center justify-between mx-auto py-2'>
                <div>
                    <a className='font-black text-4xl'>Next</a>
                </div>
                <div>
                    <ul className='flex items-center justify-between gap-5 font-semibold'>
                        <li>
                            <Link href="/" className={path == "/" ? "active" : ""}>Home</Link>
                        </li>
                        <li>
                            <Link href="/products" className={path == "/products" ? "active" : ""}>Products</Link>
                        </li>
                        <li>
                            <Link href="/category" className={path.includes("/category") ? "active" : ""} >Categories</Link>
                        </li>
                        <li>
                            <Link href="/contact" className={path == "/contact" ? "active" : ""}>Contact</Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <button className='bg-green-300 py-3 px-4 rounded-full font-black border-2 border-white'>
                        Start Now
                    </button>
                </div>
            </div>
        </nav>
    </>
  )
}
