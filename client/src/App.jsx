import React, { useState, useEffect } from "react";
import { useMediaQuery } from "@mui/material";
import { Routes, Route, useLocation } from "react-router-dom";
import axios from "axios";
import Feed from "./components/feed/Feed";
import Profile from "./components/profile/Profile";
import Registration from "./components/registration/Registration";
import Login from "./components/login/Login";
import AddPost from "./components/addPost/AddPost";
import SideBar from "./components/sideBar/SideBar";
import NavBar from "./components/navBar/NavBar";
import Post from "./components/post/Post";
import { AuthContext } from "./helpers/AuthContext";
import BottomMenu from "./components/bottomMenu/BottomMenu";
import Settings from "./components/settings/Settings";
import Support from "./components/support/Support";
import UserRating from "./components/userRating/UserRating";
import AdminPanel from "./components/adminPanel/AdminPanel";
import User from "./components/user/User";


function App() {
  const isMobile = useMediaQuery('(max-width:768px)');
  const [menuOpen, setMenuOpen] = useState(false);
  const [navUser, setNavUser] = useState({});
  const [pageTitle, setPageTitle] = useState("Лента");
  const [auth, setAuth] = useState({
    avatar: "",
    email: "",
    city: "", 
    role: null,
    id: 0, 
    status: false});
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
  
    if (path.includes('/post/')) {
      setPageTitle("Пост");
    } else if (path === "/") {
      setPageTitle("Лента");
    } else if (path.includes('/user/')) {
      setPageTitle("Пользователь");
    } else if (path === "/users") {
      setPageTitle("Пользователи");
    } else if (path === "/profile") {
      setPageTitle("Профиль");
    } else if (path === "/settings") {
      setPageTitle("Настройки");
    } else if (path === "/settings/admin") {
      setPageTitle("Админ. панель");
    } else if (path === "/support") {
      setPageTitle("Тех. поддержка");
    } else if (path === "/add_post") {
      setPageTitle("Добавить пост");
    } else if (path === "/login") {
      setPageTitle("Авторизация");
    } else if (path === "/reg") {
      setPageTitle("Регистрация");
    } else {
      setPageTitle("Лента");
    }
  }, [location]);

  useEffect(() => {
    axios.get('http://localhost:3000/user/auth', { headers: {
      accessToken: localStorage.getItem("accessToken")
    }}).then((response) => {
      if (response.data.error) {
        setAuth({ ...auth, status: false });
      } else {
        setAuth({
          email: response.data.auth.email,  
          id: response.data.auth.id, 
          status: true,
          avatar: response.data.avatar,
          city: response.data.city.name,
          role: response.data.role,
        });
      }
      console.log(response.data)
    });    
  }, [auth]);

  useEffect(() => {
    axios.get("http://localhost:3000/user/navbar", { headers: {
      accessToken: localStorage.getItem("accessToken")
    }}).then((response) => {
      setNavUser(response.data);
      console.log(response.data);
    })
  }, []);

  const toggleMenu = () => {
    if (!menuOpen) {
      setMenuOpen(true);
    } else {
      setMenuOpen(false);
    }
  }

  return (
    <>
    <AuthContext.Provider value={{auth, setAuth,}}>
      <div className="flex">

      {isMobile ? (
        <>
        <div className="h-16 bg-blue-400 relative z-50">
          <NavBar onClick={toggleMenu} title={pageTitle}/>
          {!menuOpen ? (null
          ) : (
            <div className="w-full">
              <SideBar email={navUser.email} avatar={navUser.avatar} onClick={toggleMenu} title={pageTitle} />
              <div onClick={toggleMenu} className="fixed z-10 inset-0 bg-black opacity-50"></div>
            </div>
          )}
        </div>
        </>
      ) : (
        <>
          <SideBar/>
          <div className="w-64 h-full"></div>
        </>
      ) }
      
        <main className="container mx-auto md:mr-4 my-16 md:ml-20 md:my-0 ">
          <Routes>
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/support" element={<Support />} />
            <Route path="/" element={<Feed />} />
            <Route path="/settings/admin" element={<AdminPanel />} />
            <Route path="/users" element={<UserRating />} />
            <Route path="/post/:postId" element={<Post/>} />
            <Route path="/user/:userId" element={<User/>} />
            <Route path="/reg" element={<Registration />} />
            <Route path="/login" element={<Login />} />
            <Route path="/add_post" element={<AddPost />} />
          </Routes>
        </main>

          <>
            <BottomMenu/>
          </>
      </div>

    </AuthContext.Provider>
    </>
  );
}

export default App;
