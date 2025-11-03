import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { useAuth } from '../Context/AuthContext';

const Navbar = () => {
   
    const {user , logout} = useAuth()
  return (
    <div>
        <div className="flex flex-row items-center justify-between h-140px p-3 bg-[#1a2543] backdrop-blur-md bg-opacity-40 shadow-md"
        >
            <div className='flex flex-row items-center justify-center'>
                 <h2 className="text-2xl font-bold text-white mb-3">Job<span className="text-amber-400">Hunt</span></h2>
            </div>
            <div className='flex items-center justify-center gap-4'>
    
            {user ? (
                <div className="flex items-center space-x-4">
                    <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500 " onClick={logout}>Logout</button>
                </div>
            ) :
            <div>
                <Link to={'/login'}>
                <button className="bg-[#101728] text-white px-4 py-2 rounded mr-2 hover:bg-[#1F2A44] border border-gray-500 cursor-pointer">Login</button>
                </Link>
                <Link to={'/register'} >
                <button className="bg-amber-400 text-black px-4 py-2 rounded hover:bg-amber-500 cursor-pointer">Register</button>
                </Link>
            </div>
            }
            </div>
        </div>
    </div>
  )
}

export default Navbar
