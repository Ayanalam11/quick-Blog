import React from 'react'
import { footer_data } from '../assets/assets'

function Footer() {
    return (
        <div className='px-6 md:px-16 lg:px-24 xl:px-32 bg-primary/3'>
            <div className='flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500'>

                <div>
                    
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus veniam facere necessitatibus dolorem cumque quod voluptate perspiciatis deleniti suscipit amet.</p>
                </div>

                <div className='flex flex-wrap justify-between w-full md:w-[45%] gap-5'>
                    {footer_data.map((section, index) => {
                        <div key={index}>
                            <h3 className='font-semibold text-base text-shadow-gray-900 md:mx-5 mb-2'>{section.title}
                            </h3>
                            <ul className='text-sm space-y-1'>
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <a href="#" className='hover-underline transition'>{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    })}
                </div>

            </div>
            <p className='py-4 text-center text-sm md:text-base text-gray-500'>Copyrigh 2025 @ QuickBlog Ayan Alam - All Right Reserved</p>
        </div>

    )
}

export default Footer
