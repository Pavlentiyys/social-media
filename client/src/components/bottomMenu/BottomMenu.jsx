import React from 'react';
import { Link, useLocation } from "react-router-dom";
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import AddIcon from '@mui/icons-material/Add';
import GridViewIcon from '@mui/icons-material/GridView';

function BottomMenu() {
  const location = useLocation();

  return (
    <section className='fixed md:hidden bottom-0 border-t-2 border-gray-300 bg-gray-200 w-full h-16'>
      <div className='flex justify-around items-center'>
        <Link to="/" className={`py-4 ${location.pathname === '/' || location.pathname.includes('/post') || location.pathname.includes('/user/') ? 'text-blue-600' : 'text-gray-700'}`}><GridViewIcon sx={{ fontSize: 28 }} className='my-auto' /></Link>
        <Link to="/add_post" className={`py-4 ${location.pathname === '/add_post' ? 'text-blue-600' : 'text-gray-700'}`}><AddIcon sx={{ fontSize: 28 }} /></Link>
        <Link to="/profile" className={`py-4 ${location.pathname === '/profile' ? 'text-blue-600' : 'text-gray-700'}`}><PermIdentityIcon sx={{ fontSize: 28 }} /></Link>
      </div>
    </section>
  )
}

export default BottomMenu;
