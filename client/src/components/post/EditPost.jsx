import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function EditPost({ handleEdit }) {
    const { postId } = useParams();
    const [image, setImage] = useState(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [address, setAddress] = useState("");

    useEffect(() => {
        // Загрузить текущие данные о посте
        axios.get(`http://localhost:3000/posts/${postId}`).then((response) => {
            const postData = response.data.post;
            setImage(postData.image);
            setTitle(postData.title);
            setDescription(postData.description);
            setAddress(postData.address);
        });
    }, [postId]);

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

        try {
            const response = await axios.put(`http://localhost:3000/posts/${postId}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            handleEdit();
            window.location.reload();
        } catch (error) {
            console.error("Error updating post:", error);
        }
    };

    return (
        <section className='absolute inset-0 flex justify-center items-center'>
            <div className='fixed inset-0 bg-black opacity-50'></div>
            <div className='fixed opacity-100 bottom-0 md:bottom-auto w-full md:w-2/4 md:right-20 lg:right-40 xl:right-60 h-auto z-10 bg-white rounded-lg border-gray-300 border-2 p-10'>
                <h2 className='text-center text-xl font-medium'>Редактировать</h2>
                <form onSubmit={handleSubmit}>
                    <div className='my-4'>
                        <label htmlFor="image" className='font-medium'>Изображение</label><br />
                        <input
                            type="file"
                            name='image'
                            id='image'
                            onChange={handleImageChange}
                            className='file:hidden text-gray-500 bg-gray-200 px-3 py-2 w-full rounded cursor-pointer' />
                    </div>
                    <div className='my-4'>
                        <label htmlFor="title" className='font-medium'>Название</label><br />
                        <input
                            type="text"
                            name='title'
                            id='title'
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600 '
                        />
                    </div>
                    <div className='my-4'>
                        <label htmlFor="description" className='font-medium'>Описание</label><br />
                        <textarea
                            name='description'
                            id='description'
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 h-40 w-full rounded focus:outline-blue-600 '
                        />
                    </div>
                    <div className='my-4'>
                        <label htmlFor="address" className='font-medium'>Адрес</label><br />
                        <input
                            type="text"
                            name='address'
                            id='address'
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600 '
                        />
                    </div>
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <button type='submit' className='bg-blue-600 text-white hover:bg-white hover:text-blue-600 ease-in-out duration-300 hover:border-blue-600 hover:border-2 py-3 px-5 w-full md:w-auto rounded font-medium'>Применить</button>
                        <button onClick={handleEdit} type='submit' className='border-blue-600 border-2 text-blue-600 hover:bg-blue-600 hover:text-white ease-in-out duration-300 py-3 px-5 w-full md:w-auto rounded font-medium'>Закрыть</button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default EditPost;
