import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function User() {
  let navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({});
  const [posts, setPosts] = useState([]);
  const { userId } = useParams();


  useEffect(() => {
    const fetchData = async () => {
      try {
        // Запрос данных о пользователе
        const response = await axios.get(`http://localhost:3000/user/author/${userId}`);
        const { user, city } = response.data;

        // Объединяем данные о пользователе и городе
        const userInfo = {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          image: user.image,
          city: city.name
        };
        setUserInfo(userInfo);

        // Запрос постов пользователя
        const postResponse = await axios.get(`http://localhost:3000/posts/author/${userId}`);
        setPosts(postResponse.data);
      } catch (error) {
        console.error("Ошибка при загрузке данных:", error);
      }
    };

    fetchData();
  }, [userId]);

  return (
    <div className="container mx-auto w-full md:w-5/6 p-5">
      <div className="mb-5">
        <button onClick={() => navigate(-1)} className="text-blue-600 text-lg font-medium mb-5">Вернуться</button>
      </div>
      <section>
        <div className='flex justify-center'>
          <div className='flex flex-col items-center gap-4'>
            <img 
              src={`http://localhost:3000/images/${userInfo.image}`} 
              alt="profile image"
              className='size-40 object-cover rounded-full border-blue-600 border-2'
            />
            <h2 className='text-2xl font-medium'>{userInfo.name}</h2>
          </div>
        </div>
        <div className='mt-5'>
          <h3 className='text-xl font-medium'>Ваши данные</h3>
          <div className='my-5'>
            <dl className='flex justify-between items-center border-b-2 lg:border-0 my-2'>
              <dt className='text-gray-500'>Город:</dt>
              <dd>{userInfo.city}</dd>
            </dl>
            <dl className='flex justify-between items-center border-b-2 lg:border-0 my-2'>
              <dt className='text-gray-500'>Email:</dt>
              <dd>{userInfo.email}</dd>
            </dl>
            <dl className='flex justify-between items-center border-b-2 lg:border-0 my-2'>
              <dt className='text-gray-500'>Телефон:</dt>
              <dd>{userInfo.phone}</dd>
            </dl>
          </div>
        </div>
      </section>
      <section className='my-5'>
        <h2 className='font-medium text-xl'>Мои публикации</h2>
        <div className='md:grid lg:grid-cols-2 xl:grid-cols-3 gap-3 my-3'>
          {posts.map((post, index) => (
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
  )
}

export default User;
