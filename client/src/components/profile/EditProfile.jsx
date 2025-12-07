import React, { useState, useEffect} from 'react';
import axios from 'axios';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

function EditProfile({ handleModal, handleExit, image: initialImage, name: initialName, email: initialEmail, phone: initialPhone, cityId: initialCityId }) {
  const [cities, setCities] = useState([]);
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState(initialPhone);
  const [cityId, setCityId] = useState(initialCityId);
  const [image, setImage] = useState(initialImage);

  useEffect(() => {
    axios.get("http://localhost:3000/city").then((response) => {
      setCities(response.data);
    })
  }, [])
  
  const handleImageChange = (event) => {
    setImage(event.target.files[0]);
};

  const handleSubmit = (event) => {
    event.preventDefault();

    // const newData = { name, email, phone, cityId, image };
    const formData = new FormData();
        formData.append("image", image);
        formData.append("name", name);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("cityId", cityId);


    axios.put("http://localhost:3000/user/edit", formData, { headers: {
      accessToken: localStorage.getItem("accessToken"),
      'Content-Type': 'multipart/form-data',
    }}).then((response) => {
        handleModal(formData);
        window.location.reload();
      })
      .catch((error) => {
        console.error('Error updating profile:', error);
        alert('Failed to update profile. Please try again.');
      });
  };

  // Функция для обработки загрузки изображения
  return (
    <section className='absolute inset-0 flex justify-center items-center'>
         <div className='fixed inset-0 bg-black opacity-50'></div>
          <div className='fixed opacity-100 bottom-0 h-full md:h-auto py-20 md:py-8 md:top-auto md:bottom-auto w-full md:w-2/4 md:right-20 lg:right-40 xl:right-60 h-auto z-10 bg-white rounded-lg border-gray-300 border-2 p-10'>
            <h2 className='text-center text-xl font-medium'>Редактировать</h2>
            <form onSubmit={handleSubmit}>
                <div className='my-4'>
                <label htmlFor="image" className='font-medium'>Изображение</label><br />
                <input type="file" name='image' id='image' onChange={handleImageChange} className='file:hidden text-gray-500 bg-gray-200 px-3 py-2 w-full rounded cursor-pointer' />
                </div>
                <div className='my-4'>
                <label htmlFor="name" className='font-medium'>Имя</label><br />
                <input type="text" name='name' id='name' value={name} onChange={(e) => setName(e.target.value)} className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600 ' required />
                </div>
                <div className='my-4'>
                <label htmlFor="email" className='font-medium'>Email</label><br />
                <input type="email" name='email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600 ' required />
                </div>
                <div className='my-4'>
                <label htmlFor="phone" className='font-medium'>Телефон</label><br />
                <input type="tel" name='phone' id='phone' value={phone} onChange={(e) => setPhone(e.target.value)} className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600 ' required />
                </div>
                <div className='my-4'>
                <label htmlFor="city" className='font-medium'>Город</label><br />
                <div className='bg-gray-200 relative rounded '>
                    <select name="cityId" id="city" value={cityId} onChange={(e) => setCityId(e.target.value)} className='bg-gray-200 px-3 py-2 focus:outline-blue-600 border-2 w-full appearance-none rounded' required>
                        <option value="" className='text-gray-500'>-- Выберите город --</option>
                      {cities.map((city, index) => {
                        return (
                          <option key={index} value={city.id} className='bg-gray-200 rounded'>{city.name}</option>
                        )
                      })}
                    </select>
                    <span className='absolute right-0 top-0 bottom-0 flex items-center px-2 pointer-events-none'><KeyboardArrowDownIcon /></span>
                </div>
                </div>
                <div className='flex-none md:flex justify-between items-center'>
                  <button type='submit' className='mb-4 md:mb-auto bg-blue-600 text-white hover:text-blue-600 hover:bg-white ease-in-out duration-300 hover:border-2 hover:border-blue-600 py-3 px-5 w-full md:w-auto rounded font-medium'>Применить</button>
                  <button type='submit' onClick={handleExit} className='hover:bg-blue-600 hover:text-white w-full ease-in-out duration-300 text-blue-600 border-2 border-blue-600 py-3 px-5 w-full md:w-auto rounded font-medium'>Закрыть</button>
                </div>
            </form>
          </div>
        </section>
  )
}

export default EditProfile;
