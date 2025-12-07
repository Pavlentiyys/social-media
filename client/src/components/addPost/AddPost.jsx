import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../helpers/AuthContext";
import AddIcon from '@mui/icons-material/Add';
import Login from "../login/Login";

function AddPost() {
  let navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("")
  const [address, setAddress] = useState("");

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("image", image);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("address", address);
    formData.append("city", auth.city);
    formData.append("userId", auth.id);

    const response = await axios.post("http://localhost:3000/posts", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    navigate("/")
  }

  return (
    <>
      {auth.status ? (

        <section className='container mx-auto w-full md:w-5/6 p-5 '>
          <div>
            <h2 className='text-center hidden md:block text-xl font-medium'>Добавить пост</h2>
            <form onSubmit={handleSubmit}>
                <div className='my-4'>
                <div className="flex justify-between my-2">
                  <label htmlFor="image" className='font-medium'>Изображение</label>
                  <span className="italic text-gray-500">Обязательно</span>
                </div>
                <input type="file" onChange={handleImageChange} name='image' id='image' className='file:hidden text-gray-500 bg-gray-200 px-3 py-2 w-full rounded cursor-pointer' />
                </div>
                <div className='my-4'>
                <div className="flex justify-between my-2">
                  <label htmlFor="title" className='font-medium'>Название</label>
                  <span className="italic text-gray-500">Обязательно</span>
                </div>
                <input type="text" onChange={(e) => setTitle(e.target.value)} name='title' id='title' placeholder='Введите название поста' className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600 ' />
                </div>
                <div className='my-4'>
                <div className="flex justify-between my-2">
                  <label htmlFor="description" className='font-medium'>Описание</label>
                  <span className="italic text-gray-500">Обязательно</span>
                </div>
                <textarea type="text" onChange={(e) => setDescription(e.target.value)} name='description' id='description' placeholder='Добавьте описание' className='bg-gray-200 placeholder:text-gray-500 h-24 px-3 py-2 w-full rounded focus:outline-blue-600 ' />
                </div>
                <div className='my-4'>
                <div className="flex justify-between my-2">
                  <label htmlFor="address" className='font-medium'>Адрес</label>
                  <span className="italic text-gray-500">Обязательно</span>
                </div>
                <input type="text" onChange={(e) => setAddress(e.target.value)} name='address' id='address' placeholder='Добавьте адрес' className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600 ' />
                </div>
                <button type='submit' className='w-full py-2 mt-2 border-2 border-blue-600 rounded text-white font-medium bg-blue-600 hover:bg-white hover:text-blue-600 ease-in-out duration-700 text-center'>
                    <div className="flex justify-center">
                      <AddIcon sx={{ fontSize: 24 }}/>
                      <span>Добавить</span>
                    </div>
                </button>
            </form>
          </div>
        </section>
      ) : (<Login/>)}
    </>
  )
}

export default AddPost