import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../helpers/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { auth, setAuth } = useContext(AuthContext);
  let navigate = useNavigate();

  useEffect(() => {
    // Проверяем, авторизован ли пользователь
    if (auth.status) {
      navigate("/");
    }
  }, [auth.status, navigate]);

  const login = (event) => {
    event.preventDefault();
    const data = { email: email, password: password };
    axios.post('http://localhost:3000/user/login', data)
      .then((response) => {
        if (response.data.error) {
          alert(response.data.error);
        } else {
          localStorage.setItem('accessToken', response.data.token);
          setAuth({
            email: response.data.email,
            id: response.data.id,
            status: true,
          });
          navigate("/");
          window.location.reload();
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        alert('Failed to login. Please try again.');
      });
  };

  return (
    <section className="container mx-auto w-full md:w-3/4 p-5">
      <div>
        <h2 className="text-center text-xl font-medium hidden md:block">Авторизация</h2>
        <form action="">
          <div className="my-4">
            <label htmlFor="email" className="font-medium">
              Email
            </label>
            <br />
            <input
              type="email"
              name="email"
              onChange={(event) => {
                setEmail(event.target.value);
              }}
              id="email"
              placeholder="Введите свой email"
              className="bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600"
            />
          </div>
          <div className="my-4">
            <label htmlFor="password" className="font-medium">
              Пароль
            </label>
            <br />
            <input
              type="password"
              name="password"
              onChange={(event) => {
                setPassword(event.target.value);
              }}
              id="password"
              placeholder="Введите свой пароль"
              className="bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600"
            />
          </div>
          <div className='flex justify-between my-3'>
            <p className='text-gray-600'>Нет аккаунта?</p>
            <Link to="/reg" className='text-blue-600'>Зарегистрироваться</Link>
          </div>
          <button
            className="bg-blue-600 text-white py-3 px-5 text-center w-full md:w-1/4 rounded font-medium"
            onClick={login}
          >
            Далее
          </button>
        </form>
      </div>
    </section>
  );
}

export default Login;
