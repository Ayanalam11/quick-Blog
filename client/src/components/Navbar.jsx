/*

import React from 'react'
import { useNavigate } from 'react-router-dom'

import { useAppContext } from '../context/AppContext';


function Navbar() {

    const {navigate, token} = useAppContext()

  return (
    <div className='cursor-pointer flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32'>
      <div onClick={()=>navigate('/')}>logo</div>
      <button onClick={()=>navigate('/admin')} className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2.5 px-10 rounded-full shadow-md transition duration-300 ease-in-out cursor-pointer">
  {token ? 'Dashboard' : 'Login'}
</button>

    </div>
  )
}

export default Navbar

*/


import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets'  // added this extra

function Navbar() {
  const navigate = useNavigate(); // ✅ correct way
  const { token } = useAppContext(); // ✅ only token from context

  return (
    //<div className='cursor-pointer flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32'>
    //  <div onClick={() => navigate('/')}>logo</div>
    <div className="cursor-pointer flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32">
      {/* ✅ Logo image instead of text */}
      <img
        src={assets.logo}
        alt="QuickBlog Logo"
        className="h-10 sm:h-12 object-contain"
        onClick={() => navigate('/')}
      />
      <button
        onClick={() => navigate('/admin')}
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2.5 px-10 rounded-full shadow-md transition duration-300 ease-in-out cursor-pointer"
      >
        {token ? 'Dashboard' : 'Login'}
      </button>
    </div>
  )
}

export default Navbar

