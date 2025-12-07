import React, {useState, useEffect, useContext} from 'react';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from '../../helpers/AuthContext';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';

function Settings() {
  let navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  const [editForm, setEditForm] = useState(true);
  const [passwordEdit, setPasswordEdit] = useState(false);
  const [adminPanel, setAdminPanel] = useState(false);
  const [cities, setCities] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityId, setCityId] = useState("");
  const [image, setImage] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleEdit = () => {
    setEditForm(!editForm);
    setPasswordEdit(!passwordEdit);
  };

  const handlePasswordEdit = () => {
    setPasswordEdit(!passwordEdit);
    setEditForm(!editForm);
  };

  useEffect(() => {
    axios.get("http://localhost:3000/city").then((response) => {
      setCities(response.data);
    })
  }, []);

  useEffect(() => {
    axios.get("http://localhost:3000/user/profile", { headers: {
        accessToken: localStorage.getItem("accessToken")
    }}).then((response) => {
        setImage(response.data.user.image);
        setName(response.data.user.name);
        setEmail(response.data.user.email);
        setPhone(response.data.user.phone);
        setCityId(response.data.user.cityId);
    }).catch((error) => {
        console.error("Error fetching user profile:", error);
    });
}, []);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
};

  const handleSubmit = (event) => {
    event.preventDefault();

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
        
        window.location.reload();
      })
      .catch((error) => {
        console.error('Error updating profile:', error);
      });
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    axios.put("http://localhost:3000/user/change/password", {
      password: password,
      newPassword: newPassword
    }, { headers: {
      accessToken: localStorage.getItem("accessToken"),
    }}).then((response) => {
        
        setPassword("");
        setNewPassword("");
      })
      .catch((error) => {
        console.error('Error updating password:', error);
      });
  };

  return (
    <section className='container mx-auto w-full md:w-5/6 p-5'>
      <h2 className='text-center hidden md:block text-xl font-medium mb-5'>Настройки</h2>
        <div className='flex flex-col gap-2'>
      {editForm ? (
        <div className='w-full bg-white rounded-lg px-10'>
            <h2 className='text-center text-xl font-medium'>Редактирование</h2>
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
                <button type='submit' className='mb-5 w-full p-2 bg-green-700 text-white ease-in duration-300 rounded font-medium hover:bg-white hover:text-green-700 hover:border-2 hover:border-green-700 border-2'>
                  <div className="flex items-center justify-center gap-1">
                    <CheckIcon/>
                    Применить
                  </div>
                  </button>
            </form>
          </div>
      ) : (
        <button onClick={handleEdit} className='p-2 bg-blue-600 text-white hover:text-blue-600 hover:bg-white hover:border-2 ease-in-out duration-300 rounded font-medium hover:border-blue-600 border-2'>
          <div className='flex items-center justify-center gap-1'>
            <EditIcon/>
            Редактировать
          </div>
          </button>
      )}
      {passwordEdit ? (
        <section className='container mx-auto px-10'>
          <h2 className='text-center text-xl font-medium'>Сменить пароль</h2>
          <form onSubmit={handlePasswordSubmit}>
              <div className='my-4'>
                <label htmlFor="last_password" className='font-medium'>Старый пароль</label><br />
                <input type="password" name='last_password' id='last_password' placeholder='Введите старый пароль' value={password} onChange={(e) => setPassword(e.target.value)} className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600 ' required />
              </div>
              <div className='my-4'>
                <label htmlFor="password" className='font-medium'>Новый пароль</label><br />
                <input type="password" name='password' id='password' placeholder='Введите новый пароль' value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className='bg-gray-200 placeholder:text-gray-500 px-3 py-2 w-full rounded focus:outline-blue-600 ' required />
              </div>
              <button type='submit' className='mb-5 w-full p-2 bg-green-700 text-white ease-in duration-300 rounded font-medium hover:bg-white hover:text-green-700 hover:border-2 hover:border-green-700 border-2'>
                <div className='flex items-center justify-center gap-1'>
                  <CheckIcon/>  
                  Применить
                </div>
              </button>
          </form>
        </section>
      ) : (
        <button onClick={handlePasswordEdit} className='p-2 bg-blue-600 text-white hover:text-blue-600 hover:bg-white hover:border-2 ease-in-out duration-300 rounded font-medium hover:border-blue-600 border-2'>
          <div className='flex items-center justify-center gap-1'>
            <VisibilityIcon/>
            Сменить пароль
          </div>
        </button>
      )}
      {auth.role === true ? (
        <button onClick={() => {navigate("/settings/admin")}} className='p-2 bg-blue-600 text-white hover:text-blue-600 hover:bg-white hover:border-2 ease-in-out duration-300 rounded font-medium hover:border-blue-600 border-2'>
          <div className='flex items-center justify-center gap-1'>
            <ManageAccountsIcon/>
            Админская панель
          </div>
        </button>   
      ) : (null)}
        </div>
    </section>
  )
}

export default Settings
