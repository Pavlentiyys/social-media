import React, { useState } from 'react';
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import CloseIcon from '@mui/icons-material/Close';

function DeletePost({ handleDelete }) {
    const { postId } = useParams();
    const navigate = useNavigate();


    const onDelete = async () => {
        const response = await axios.delete(`http://localhost:3000/posts/${postId}`);
        navigate("/");
    }


  return (
    <section className='absolute inset-0 flex justify-center items-center'>
        <div className='fixed inset-0 bg-black opacity-50'></div>
            <div className='fixed opacity-100 bottom-0 md:bottom-auto w-full md:w-96 h-auto z-50 bg-white rounded-lg border-gray-300 border-2 p-10'>
                <div>
                    <h2 className='text-xl font-medium text-center mb-5'>Вы уверены, что хотите удалить запись?</h2>
                    <p className='text-gray-600 text-center my-5'>После удаления посты восстановлению не подлежат, хорошенько обдумайте своё решение</p>
                    <div className='flex flex-col gap-3 md:flex-row'>
                        <button onClick={onDelete} className='ease-in duration-300 bg-red-600 hover:bg-white hover:text-red-600 hover:border-red-600 hover:border-2 text-white py-2 font-medium px-3 w-full rounded'>
                            <span className='flex justify-center items-center '>
                                <DeleteOutlineIcon/>
                                Удалить
                            </span>
                        </button>
                        <button onClick={handleDelete} className='ease-in duration-300 bg-blue-600 text-white hover:text-blue-600 hover:border-2 hover:border-blue-600 hover:bg-white py-2 font-medium px-3 w-full rounded '>
                            <span className='flex justify-center items-center'>
                                <CloseIcon/>
                                Отмена
                            </span>
                        </button>
                    </div>
                </div>
            </div>
    </section>
  )
}

export default DeletePost