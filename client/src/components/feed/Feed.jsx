import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import SearchIcon from '@mui/icons-material/Search';
import DataUsageIcon from '@mui/icons-material/DataUsage';
import Filter from '../filter/Filter';

function Feed() {
    let navigate = useNavigate();
    const [filterModal, setFilterModal] = useState(false);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCities, setSelectedCities] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3000/posts").then((response) => {
            setPosts(response.data.reverse());
            setLoading(false);
        });
    }, []);

    const openFilter = () => {
        setFilterModal(!filterModal);
    };

    const handleInputChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleCityChange = (selectedCities) => {
        setSelectedCities(selectedCities);
    };

    const filteredPosts = posts.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (selectedCities.length === 0 || selectedCities.includes(post.city))
    );

  return (
    <>

        <section className='container mx-auto w-full md:w-5/6 p-5 '>
            <div className='flex: none md:flex justify-between items-center mb-5 gap-5'>
                <h2 className='font-medium text-3xl mb-4 md:mb-auto hidden md:block'>Лента</h2>
                <div className='flex justify-between items-center gap-5'>  
                        <div className='flex items-center bg-gray-300 rounded px-2 w-full md:w-2/3 xl:w-96'>
                            <SearchIcon className='text-gray-600'/>
                            <input 
                                type="search" 
                                className='focus:outline-none bg-gray-300 px-2 py-2 w-full placeholder:text-gray-600' 
                                placeholder='Поиск' 
                                value={searchTerm} 
                                onChange={handleInputChange} 
                            />
                        </div>
                    <div className='relative'>      
                        <button onClick={openFilter} className='bg-blue-600 text-white px-8 py-2 rounded font-medium'>Фильтр</button>
                        <div className='ease-in-out duration-600'>
                            {!filterModal || (<Filter onCityChange={handleCityChange} />)}
                        </div>
                    </div>
                </div>
            </div>
            <div className='md:grid lg:grid-cols-2 xl:grid-cols-3 gap-3 my-3'>
            {loading ? (
                <div className='absolute inset-x-2/4 inset-y-2/4 flex items-center justify-center'>
                    <DataUsageIcon className='animate-spin text-blue-600' sx={{ fontSize: 160 }} />
                </div>
            ) : (
                <>
            {filteredPosts.map((post, index) => {
                return (
                    <motion.article 
                    key={index} 
                    onClick={() => {navigate(`/post/${post.id}`)}} 
                    whileHover={{scale: 1.1}}
                    className='p-5 shadow-xl rounded cursor-pointer'>

                    <div className='w-full h-auto rounded'>
                        <img 
                            src={`http://localhost:3000/images/${post.image}`} 
                            alt="image" 
                            className='z-2 w-full lg:h-72 xl:h-64 object-cover' 
                            />
                    </div>
                        

                    <div>
                        <h3 className='text-lg font-medium whitespace-nowrap overflow-ellipsis overflow-hidden'>{post.title}</h3>
                        <time className='text-gray-600'>{post.date}</time>
                    </div>      
                </motion.article>
                )
            })
            }
                </>
            )}
            </div>
        </section>
    </>
  )
}

export default Feed;
