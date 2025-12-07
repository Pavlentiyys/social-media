import React, { useState } from 'react';
import axios from "axios";
import TelegramIcon from '@mui/icons-material/Telegram';

function Support() {
  const [text, setText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post("http://localhost:3000/support", { text }, {
        headers: {
          accessToken: localStorage.getItem("accessToken")
        }
      });
      
      // Очистка формы после успешной отправки
      setText("");
    } catch (error) {
      console.error("Ошибка при отправке вопроса:", error);
    }
  };

  return (
    <>
      <div className='bg-blue-900 z-10 inset-0 w-full h-48 absolute'></div>
      <section className='container z-20 mx-auto w-full md:w-5/6'>
        <div className='flex flex-col justify-center my-5'>
          <h2 className='font-medium z-10 text-white text-lg my-4 text-center hidden md:block'>Тех.поддержка</h2>
          <div className='mx-auto w-96 z-20 text-center'>
            <p className='text-white'>Если у вас возникли какие-то проблемы по поводу сайта, вы можете связаться с нами используя данную форму.</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className='my-16 mx-5'>
              <div className='my-4'>
                <label htmlFor="text" className='font-medium text-lg'>Вопрос:</label>
                <textarea 
                  name="text" 
                  id="text" 
                  placeholder="Задайте нам интересующий вас вопрос" 
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className='bg-gray-200 my-3 h-24 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-900'
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="flex items-center justify-center gap-1 text-white w-full md:w-1/3 xl:w-1/4 p-2 bg-blue-900 hover:bg-white text-white hover:text-blue-900 ease-in-out duration-300 rounded font-medium border-blue-900 border-2"
              >
                <TelegramIcon/>
                Отправить
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}

export default Support;
