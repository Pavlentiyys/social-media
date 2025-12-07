import React, { useState, useEffect, useContext} from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import CloseIcon from '@mui/icons-material/Close';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import AddIcon from '@mui/icons-material/Add';
import GridViewIcon from '@mui/icons-material/GridView';
import SettingsIcon from '@mui/icons-material/Settings';
import LoginIcon from '@mui/icons-material/Login';
import GroupIcon from '@mui/icons-material/Group';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { AuthContext } from "../../helpers/AuthContext";

function SideBar({ onClick, avatar, email }) {
  const navigate = useNavigate();
  const { auth, setAuth } = useContext(AuthContext);
  const isMobile = useMediaQuery('(max-width:768px)');
  const [userMenu, setUserMenu] = useState(false);

  const openUserMenu = () => {
    setUserMenu(!userMenu);
  };
  const logout = () => {
    localStorage.removeItem("accessToken");
    setAuth({
      avatar: "",
      email: "", 
      id: 0, 
      status: false,
    });
  };

  return (
    <>
      <div className="relative md:absolute z-30 h-16">
      <motion.nav
      initial={{ x: '-100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className='w-64 md:w-72 bg-blue-600 fixed flex flex-col justify-between h-full z-10 px-4'>
              <div>
                <div className='flex items-center md:flex-none md:m-3 gap-3'>  
                  <button onClick={onClick} className='md:hidden my-5 mx-3'>
                      <CloseIcon className='text-white'/>
                  </button>
                  <h2 className="font-medium text-white text-2xl mr-10 ease-in-out duration-300">
                      Web-app
                  </h2>
                </div>
                <div className="text-white font-medium text-lg flex flex-col">   
                  {isMobile || (
                    <>
                    <Link onClick={onClick} to="/" className="flex items-center gap-3 hover:bg-blue-800 ease-in-out duration-300 py-2 pl-3 rounded-md">
                      <GridViewIcon/>
                      Лента
                    </Link>
                    {!auth.status || (
                    <>
                    <Link onClick={onClick} to= "/add_post" className="flex items-center gap-3 hover:bg-blue-800 ease-in-out duration-300 py-2 pl-3 rounded-md">
                      <AddIcon/>
                      Добавить пост
                    </Link>
                    <Link onClick={onClick} to="/profile" className="flex items-center gap-3 hover:bg-blue-800 ease-in-out duration-300 py-2 pl-3 rounded-md">
                      <PermIdentityIcon/>
                      Профиль
                    </Link>
                    </>
                    )}
                    </>
                  )}
                  {auth.status && (
                    <>
                    <Link onClick={onClick} to="/users" className="flex items-center gap-3 hover:bg-blue-800 ease-in-out duration-300 py-2 pl-3 rounded-md">
                        <GroupIcon/>
                        Пользователи
                      </Link>
                      <Link onClick={onClick} to="/settings" className="flex items-center gap-3 hover:bg-blue-800 ease-in-out duration-300 py-2 pl-3 rounded-md">
                        <SettingsIcon/>
                        Настройки
                      </Link>
                      <Link onClick={onClick} to="/support" className="flex items-center gap-3 hover:bg-blue-800 ease-in-out duration-300 py-2 pl-3 rounded-md">
                        <HelpOutlineIcon/>
                        Тех. поддержка
                      </Link>
                    </>
                  )}
                  {!auth.status && (
                    <>
                      <Link onClick={onClick} to="/login" className="flex items-center gap-3 hover:bg-blue-800 ease-in-out duration-300 py-2 pl-3 rounded-md">
                        <LoginIcon/>
                        Войти
                        </Link>
                      {/* <Link onClick={onClick} to="/reg" className="hover:bg-blue-800 ease-in-out duration-300 py-2 pl-3 rounded-md">Регистрация</Link> */}
                    </>
                  )}
                </div>
              </div>
              
              <div className='relative'>
              {userMenu && auth.status && (
                  <div className='absolute z-10 right-0 left-10 bottom-12 rounded h-auto bg-white'>
                    <div className='px-4 py-2'>
                      <h4 className='cursor-pointer' onClick={logout}>Выйти из системы</h4>
                      <Link onClick={openUserMenu} to="/profile">Профиль</Link>
                    </div>
                  </div>
                )}
                <div onClick={auth.status ? (openUserMenu) : (null)} className='my-5 cursor-pointer flex items-center gap-2'>
                  {auth.avatar ? (
                    <img src={`http://localhost:3000/images/${auth.avatar}`} className='size-10 rounded-full' alt="avatar" />
                  ) : (<AccountCircleIcon className='text-white' sx={{ fontSize: 40 }}/>)}
                  <h3 className='font-medium whitespace-nowrap overflow-ellipsis overflow-hidden text-md text-white empty:hidden'>{auth.email ? (auth.email) : ("Гость")}</h3>
                </div>
              </div>
            </motion.nav>
      </div>
    </>
  )
}

export default SideBar