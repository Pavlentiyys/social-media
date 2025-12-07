import React, { useState, useEffect } from 'react';
import axios from 'axios';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useNavigate, Link } from 'react-router-dom';

function Registration() {
  let navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [name, setName] = useState('');
  const [cityId, setCityId] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [cities, setCities] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/city')
      .then((response) => {
        setCities(response.data);
      })
      .catch((error) => {
        console.error('Error fetching cities:', error);
      });
  }, []);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('image', image);
    formData.append('name', name);
    formData.append('cityId', cityId);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('password', password);

    try {
      const response = await axios.post('http://localhost:3000/user/reg', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      navigate('/login');
    } catch (error) {
      console.error('Error registering user:', error);
      alert('Failed to register user. Please try again.');
    }
  };

  return (
    <section className="container mx-auto w-full md:w-3/4 p-5">
      <div>
        <h2 className="text-center text-xl font-medium hidden md:block">Регистрация</h2>
        <form onSubmit={handleSubmit}>
          <div className="my-4">
            <label htmlFor="image" className="font-medium">Изображение</label><br />
            <input
              type="file"
              name="image"
              id="image"
              onChange={handleImageChange}
              className="file:hidden text-gray-500 bg-gray-200 px-3 py-2 w-full rounded cursor-pointer"
            />
          </div>
          <div className="my-4">
            <label htmlFor="name" className="font-medium">Имя</label><br />
            <input
              type="text"
              name="name"
              id="name"
              onChange={(e) => setName(e.target.value)}
              placeholder="Введите своё имя"
              className="bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600"
            />
          </div>
          <div className="my-4">
            <label htmlFor="email" className="font-medium">Email</label><br />
            <input
              type="email"
              name="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Введите свой email"
              className="bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600"
            />
          </div>
          <div className="my-4">
            <label htmlFor="phone" className="font-medium">Телефон</label><br />
            <input
              type="tel"
              name="phone"
              id="phone"
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Введите свой номер телефона"
              className="bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600"
            />
          </div>
          <div className="my-4">
            <label htmlFor="password" className="font-medium">Пароль</label><br />
            <input
              type="password"
              name="password"
              id="password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Введите свой пароль"
              className="bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600"
            />
          </div>
          <div className="my-4 z-10">
            <label htmlFor="city" className="font-medium">Город</label><br />
            <div className="bg-gray-200 relative rounded">
              <select
                name="city"
                id="city"
                onChange={(e) => setCityId(e.target.value)}
                className="z-1 bg-gray-200 px-3 py-2 focus:outline-blue-600 border-2 w-full appearance-none rounded"
              >
                <option value="" className="text-gray-500">-- Выберите город --</option>
                {cities.map((city, index) => (
                  <option key={index} value={city.id} className="bg-gray-200 rounded">{city.name}</option>
                ))}
              </select>
              <span className="absolute right-0 top-0 bottom-0 flex items-center px-2 pointer-events-none"><KeyboardArrowDownIcon /></span>
            </div>
          </div>
          <div className='flex justify-between my-3'>
            <p className='text-gray-600'>Уже зарегистрированы?</p>
            <Link to="/login" className='text-blue-600'>Авторизация</Link>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white py-3 px-5 w-full md:w-auto rounded font-medium"
          >
            Зарегистрироваться
          </button>
        </form>
      </div>
    </section>
  );
}

export default Registration;
