import React, {useState, useEffect} from 'react';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserRating() {
  let navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/user/rating").then((response) => {
      setUsers(response.data.sort((a, b) => b.postCount - a.postCount));
    })
  }, [])

  function getPostWord(count) {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return "лайков";
    } else if (lastDigit === 1) {
        return "лайк";
    } else if (lastDigit >= 2 && lastDigit <= 4) {
        return "лайка";
    } else {
        return "лайков";
    }
}
  return (
    <section className='container mx-auto w-full md:w-5/6'>
      <div className='my-5'>
          <h2 className='text-xl font-medium text-center hidden md:block my-5'>Пользователи</h2>
          <div className='flex flex-col gap-3'>
            {users.filter(user => user.postCount > 0).map((user, index) => {
              return (
              <div key={index} onClick={() => {navigate(`/user/${user.id}`)}} className='flex justify-between items-center hover:bg-gray-200 ease-in-out duration-300 py-3 px-5 rounded-lg cursor-pointer'>
                <div className='flex gap-5 items-center'>
                  <img src={`http://localhost:3000/images/${user.image}`} className='size-16 rounded-full object-cover' alt="" />
                  <div>
                    <h3 className='font-medium'>{user.name}</h3>
                    <span className='text-gray-500'>{user.postCount} {getPostWord(user.postCount)}</span>
                  </div>
                  
                </div>
                <ArrowForwardIosIcon className='text-gray-600'/>
              </div>
              )
            })}
          </div>
      </div>
    </section>
  )
}

export default UserRating