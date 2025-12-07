import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../helpers/AuthContext';

function AdminPanel() {
    let navigate = useNavigate();
    const { auth } = useContext(AuthContext);
    const [supports, setSupports] = useState([]);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchSupportRequests = async () => {
            try {
                const response = await axios.get("http://localhost:3000/support");
                setSupports(response.data);
            } catch (error) {
                console.error("Ошибка при получении запросов на поддержку:", error);
            }
        };

        fetchSupportRequests();
    }, []);

    useEffect(() => {
        axios.get("http://localhost:3000/user/admin").then((response) => {
            setUsers(response.data);

        });
    }, []);

    const handleChangeRole = async (userId, role) => {
        try {
            await axios.put(`http://localhost:3000/user/admin/change/${userId}`, { role: role });
            // После успешного изменения роли, обновите список пользователей
            const response = await axios.get("http://localhost:3000/user/admin");
            setUsers(response.data);

        } catch (error) {
            console.error("Ошибка при изменении роли пользователя:", error);
        }
    };

    return (
        <section className='container mx-auto w-full md:w-5/6 p-5 md:pl-40 lg:pl-36 xl:pl-24'>
            <div className="mb-5">
                <button onClick={() => navigate(-1)} className="text-blue-600 text-lg font-medium mb-5">Вернуться</button>
            </div>
            <div>
                <h2 className='text-center hidden md:block text-xl font-medium'>Админ панель</h2>
                <h2 className='text-center text-lg mt-8 font-medium'>Тех. поддержка</h2>
                <div className="flex overflow-x-auto p-4">
                    {supports.map((support, index) => (
                        <div key={index} className="flex-shrink-0 w-60 h-48 bg-gray-200 rounded-lg shadow-md mr-4 mb-4">
                            <div className="p-4">
                                <div>
                                    <h3 className="font-medium">{support.email}</h3>
                                    <p className="text-gray-700">{support.text}</p>
                                </div>
                                <date className="text-gray-500">{support.date}</date>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className='my-5'>
                <h2 className='font-medium text-lg my-3'>Выдать роль администратора</h2>
                <div className='grid sm:grid-cols-2 md:grid-cols-1'>    
                {users.map((user, index) => (
                    <div key={index} className='flex flex-col md:flex-row justify-between items-center hover:bg-gray-200 hover:border-2 text-blue-600 bg-white ease-in duration-300 py-3 px-5 rounded-lg mb-4'>
                        <div onClick={() => navigate(`/user/${user.id}`)} className='flex flex-col md:flex-row gap-5 items-center cursor-pointer md:w-4/5'>
                          <img src={`http://localhost:3000/images/${user.image}`} className='size-16 rounded-full object-cover' alt="" />
                          <h3 className='font-medium text-blue-600'>{user.name}</h3>
                        </div>
                        <select 
                            name="admin" 
                            className='font-medium text-white focus:outline-none bg-blue-600 rounded-lg px-2 py-1 md:w-1/5' 
                            id="admin" 
                            value={user.role.toString()} 
                            onChange={(e) => handleChangeRole(user.id, e.target.value === 'true')}>
                        <option className='font-medium bg-blue-600 text-white' value={false.toString()}>Пользователь</option>
                        <option className='font-medium bg-blue-600 text-white' value={true.toString()}>Админ</option>
                      </select>
                    </div>
                ))}
                </div>
            </div>
        </section>
    );
}

export default AdminPanel;
