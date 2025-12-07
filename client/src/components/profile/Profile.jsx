import React, { useState, useEffect, useContext } from 'react';
import axios from "axios";
import EditProfile from './EditProfile';
import EditIcon from '@mui/icons-material/Edit';
import { AuthContext } from "../../helpers/AuthContext";
import Login from "../login/Login";
import { useNavigate } from 'react-router-dom'; // Добавлен импорт

function Profile() {
    const { auth } = useContext(AuthContext);
    const [editModal, setEditModal] = useState(false);
    const [image, setImage] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [cityId, setCityId] = useState(null);
    const [myPosts, setMyPosts] = useState([]);
    const navigate = useNavigate(); // Инициализирован hook useNavigate

    const handleEditOpen = () => {
        setEditModal(true);
    };

    useEffect(() => {
        axios.get("http://localhost:3000/user/profile", { headers: {
            accessToken: localStorage.getItem("accessToken")
        }}).then((response) => {
            setImage(response.data.user.image);
            setName(response.data.user.name);
            setEmail(response.data.user.email);
            setPhone(response.data.user.phone);
            setCityId(response.data.user.cityId);
        }).catch((error) => {
            console.error("Error fetching user profile:", error);
        });
    }, []);

    useEffect(() => {
        axios.get("http://localhost:3000/user/posts", { headers: {
            accessToken: localStorage.getItem("accessToken")
        }}).then((response) => {
            setMyPosts(response.data);
        }).catch((error) => {
            console.error("Error fetching user posts:", error);
        });
    }, []);
    
    const handleEditClose = (formData) => {
        setEditModal(false);
        setImage(formData.image); // Обновление изображения профиля
        setName(formData.name);
        setEmail(formData.email);
        setPhone(formData.phone);
        setCityId(formData.cityId);
    };

    const handleExit = () => {
        setEditModal(false);
    };

    return (
        <>
            {editModal ? (
                <EditProfile handleExit={handleExit} handleModal={handleEditClose} image={image} name={name} email={email} phone={phone} cityId={cityId} />
            ) : null}
            {auth.status ? (
                <div className="container mx-auto w-full md:w-5/6 p-5">
                    <section className=''>
                        <div className='flex justify-center'>
                            <div className='flex flex-col items-center gap-4'>
                                <img 
                                    src={`http://localhost:3000/images/${image}`} 
                                    alt="profile image"
                                    className='size-40 object-cover rounded-full border-blue-600 border-2'
                                />
                                <h2 className='text-2xl font-medium'>{name}</h2>
                            </div>
                        </div>
                        <div className='mt-5'>
                            <h3 className='text-xl font-medium'>Ваши данные</h3>
                            <div className='my-5'>
                                <dl className='flex justify-between items-center border-b-2 lg:border-0 my-2'>
                                    <dt className='text-gray-500'>Город:</dt>
                                    <dd>{auth.city}</dd>
                                </dl>
                                <dl className='flex justify-between items-center border-b-2 lg:border-0 my-2'>
                                    <dt className='text-gray-500'>Email:</dt>
                                    <dd>{email}</dd>
                                </dl>
                                <dl className='flex justify-between items-center border-b-2 lg:border-0 my-2'>
                                    <dt className='text-gray-500'>Телефон:</dt>
                                    <dd>{phone}</dd>
                                </dl>
                            </div>
                            <button onClick={handleEditOpen} className='flex items-center justify-center gap-1 text-white w-full md:w-1/3 xl:w-1/4 p-2 bg-blue-600 hover:bg-white text-white hover:text-blue-600 ease-in-out duration-300 rounded font-medium border-blue-600 border-2'>
                                <EditIcon sx={{ fontSize: 24 }}/>
                                <span className='font-medium'>Редактировать</span>
                            </button>
                        </div>
                    </section>
                    <section className='my-5'>
                        <h2 className='font-medium text-xl'>Мои публикации</h2>
                        <div className='md:grid lg:grid-cols-2 xl:grid-cols-3 gap-3 my-3'>
                            {myPosts.map((post, index) => (
                                <article key={index} onClick={() => {navigate(`/post/${post.id}`)}} className='p-5 shadow-xl hover:opacity-50 ease-in-out rounded ease-in-out duration-300 cursor-pointer'>
                                    <div className='w-full h-auto rounded'>
                                        <img 
                                            src={`http://localhost:3000/images/${post.image}`} 
                                            alt="image" 
                                            className='z-2 w-full h-60 object-cover' 
                                        />
                                    </div>
                                    <div>
                                        <h3 className='text-lg font-medium whitespace-nowrap overflow-ellipsis overflow-hidden'>{post.title}</h3>
                                        <time className='text-gray-600'>{post.date}</time>
                                    </div>     
                                </article>
                            ))}
                        </div>
                    </section>
                </div>
            ) : (<Login/>)}
        </>
    );
}

export default Profile;
