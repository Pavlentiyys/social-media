import React from 'react'
import MenuIcon from "@mui/icons-material/Menu";

function NavBar({onClick, title}) {
  return (
    <>
        <nav className=" bg-blue-600 fixed w-full ease-in-out duration-300">
                <div className="flex items-center justify-between">
                  <button onClick={onClick}>
                    <MenuIcon className='text-white my-5 ml-10'/>
                  </button>
                  <h2 className="font-medium text-white text-2xl mr-16">
                    {title} 
                  </h2>
                <div></div>
            </div>
        </nav>

    </>
  )
}

export default NavBar