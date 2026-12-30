import React from 'react'

export default function CategoriesLayout({children} : LayoutProps<"/category">) {
  return (
    <>
    <div className='container mx-auto'>
        <div className='grid grid-cols-5'>
            <div className='col-span-1'>
                <aside className='bg-green-400 h-screen text-white p-10 space-y-3 mt-3'>
                    <ul>
                        <li>
                            <a href=''>Men</a>
                        </li>
                        <li>
                            <a href=''>Women</a>
                        </li>
                        <li>
                            <a href=''>Kids</a>
                        </li>
                    </ul>
                </aside>
            </div>
            <div className='col-span-4'>
                {children}
            </div>
        </div>
    </div>
    </>
  )
}
