import React, { useState } from 'react';
import {
  Menu,
  X,
  LayoutDashboard,
  Briefcase,
  FileText,
  User,
  Home,
} from "lucide-react";
import { Link } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import GradientButton from './nurui/gradient-button';

const Sidebar = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const {user} = useAuth();
    
      const menuItems = [
        
        { name: "Home", icon: <Home size={20} /> , Link: "/"},
        { name: "Jobs", icon: <Briefcase size={20} /> , Link: "/jobs"},
        { name: "Applications", icon: <FileText size={20} /> , Link: "/applications"}
      ];

  return (
    <>
       <aside
              className={`w-[240px] md bg-[#162039] p-2 fixed top-[64px] bottom-0 left-0 overflow-hidden transition-all duration-300 shadow-lg hidden md:flex flex-col justify-between`}
            >
              <div>
                {/* Header + Toggle */}
                
                <div className="flex items-center justify-between mt-3">
                  <Link to={'/jobs'} className='w-full'>
                 <GradientButton />
                  </Link>
                </div>
             
                {/* Menu Items */}
                <ul className="space-y-5 mt-[20px]">
                   <li className='w-full'>
                    
                                {user && user?.role === "employer" && (
                                    <Link to={'/employer'}>
                                    <button className="bg-yellow-300 text-black px-4 py-2 rounded mr-2 hover:bg-yellow-400 border border-white-500 cursor-pointer w-full">Dashboard</button>
                                    </Link>
                                )}
                                {user && user?.role === "admin" && (
                                    <Link to={'/admin/panel'}>
                                    <button className="bg-yellow-300 text-black px-4 py-2 rounded mr-2 hover:bg-yellow-400 border border-gray-500 cursor-pointer w-full">Admin Panel</button>
                                    </Link>
                                )}
                    
                    {user && user.role === 'employer' && (
                      <Link to="/employer/applications" className="w-full">
                        <button className='p-3 bg-[#121A28] hover:bg-[#1F2A44] text-white rounded-md w-full mt-[20px]'>
                        Manage Applications
                        </button>
                      </Link>
                    )}
                  </li>
                  {menuItems.map((item, index) => (
                    <Link to={item.Link} key={index} className='block'>
                    <li
                      key={index}
                      className="flex w-full items-center gap-3 p-5 rounded-lg bg-[#121A28] hover:bg-[#1F2A44] cursor-pointer transition-all group"
                    >
                      <span className="text-amber-400">{item.icon}</span>
                      <span
                        className={`text-gray-300 text-sm font-medium whitespace-nowrap transition-all duration-200 group-hover:block`}
                      >
                        {item.name}
                      </span>
                    </li>
                    </Link>
                  ))}
                </ul>
              </div>


              {/* Bottom Label */}
              <div
                className={`text-center text-gray-500 text-xs transition-all duration-300`}
              >
                © 2025 JobVerse
              </div>
            </aside>

            <div className="absolute to-0% left-0 z-50 w-full h-auto bg-amber-400">
            <aside
              className={`w-[200px] bg-[#162039] backdrop-blur-2xl bg-opacity-40 shadow-2xl p-4 fixed top-[64px] bottom-0 left-0 overflow-hidden transition-all duration-300 shadow-lg flex flex-col justify-between md:hidden z-50 ${
                sidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div>
                {/* Header + Toggle */}
                <div className="flex items-center justify-between">
                <div className="flex items-center justify-between mt-3 w-full">
                  <Link to={'/jobs'} className='w-full'>
                  <button className="focus:outline-none bg-amber-500 text-black p-2.5 rounded-md shadow-md w-full">
                    Find Your Job
                  </button>
                  </Link>
                </div>
                 
                </div>
                {/* Menu Items */}
                <ul className="space-y-5 mt-[20px]">
                  <li className='w-full'>
                    
                                {user && user?.role === "employer" && (
                                    <Link to={'/employer'}>
                                    <button className="bg-[#1ec04f] text-white px-4 py-2 rounded mr-2 hover:bg-[#45cc3e] border border-white-500 cursor-pointer w-full">Dashboard</button>
                                    </Link>
                                )}
                                {user && user?.role === "admin" && (
                                    <Link to={'/admin/panel'}>
                                    <button className="bg-[#1ec04f] text-white px-4 py-2 rounded mr-2 hover:bg-[#45cc3e] border border-gray-500 cursor-pointer w-full">Admin Panel</button>
                                    </Link>
                                )}
                  </li>
                  {menuItems.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 p-2 rounded-lg bg-[#121A28] hover:bg-[#1F2A44] cursor-pointer transition-all group"
                    >
                      <span className="text-amber-400">{item.icon}</span>
                      <span
                        className={`text-gray-300 text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                          sidebarOpen
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-2 hidden"
                        } group-hover:block`}
                      >
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Bottom Label */}
              <div
                className={`text-center text-gray-500 text-xs transition-all duration-300`}
              >
                © 2025 JobVerse
              </div>
            </aside>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`md:hidden ${sidebarOpen ? "hidden" : "block"} fixed top-20 left-4 z-50 bg-[#162039] backdrop-blur-md shadow-2xl bg-opacity-35 p-2 rounded-md text-gray-400 hover:text-white focus:outline-none shadow-lg`}
            >
              <Menu size={20} />
            </button>
        
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`md:hidden ${sidebarOpen ? "block" : "hidden"} fixed top-20 left-53 z-50 bg-[#162039] backdrop-blur-md shadow-2xl bg-opacity-35 p-2 rounded-md text-gray-400 hover:text-white focus:outline-none shadow-lg`}
            >
              <X size={20} />
            </button>
    </>
  )
}

export default Sidebar
