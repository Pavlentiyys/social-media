import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import EditPost from "./EditPost";
import DeletePost from "./DeletePost";
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { AuthContext } from "../../helpers/AuthContext";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import SendIcon from '@mui/icons-material/Send';

function Post() {
  let navigate = useNavigate();
  let { postId } = useParams();
  const { auth } = useContext(AuthContext);
  const [post, setPost] = useState({});
  const [author, setAuthor] = useState("");
  const [avatar, setAvatar] = useState("");
  const [email, setEmail] = useState("");
  const [likedPost, setLikedPost] = useState([]);
  const [myLike, setMyLike] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [postLiked, setPostLiked] = useState("text-gray-600 border-blue-600");
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postResponse, likesResponse, commentsResponse] = await Promise.all([
          axios.get(`http://localhost:3000/posts/${postId}`),
          axios.get(`http://localhost:3000/likes/${postId}`),
          axios.get(`http://localhost:3000/comments/${postId}`)
        ]);

        setPost(postResponse.data.post);
        setAuthor(postResponse.data.author);
        setAvatar(postResponse.data.avatar);
        setEmail(postResponse.data.email);
        setLikedPost(likesResponse.data);
        setComments(commentsResponse.data);
        console.log(postResponse.data.author);
        likesResponse.data.forEach((like) => {
          if (like.userId === auth.id) {
            setMyLike(true);
            setPostLiked("text-white border-red-500 bg-red-500");
          }
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [auth.id, postId]);

  const toggleLike = async () => {
    try {
      const response = await axios.post(
        "http://localhost:3000/likes",
        { postId: postId },
        { headers: { accessToken: localStorage.getItem("accessToken") } }
      );

      if (response.data.liked) {
        setLikedPost((prev) => [...prev, { userId: auth.id }]);
        setMyLike(true);
        setPostLiked("text-white border-red-500 bg-red-500");
      } else {
        setLikedPost((prev) => prev.filter((like) => like.userId !== auth.id));
        setMyLike(false);
        setPostLiked("text-gray-600 border-blue-600");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const submitComment = async () => {
    try {
      const response = await axios.post(
        `http://localhost:3000/comments`,
        { postId, comment: newComment },
        { headers: { accessToken: localStorage.getItem("accessToken") } }
      );

      if (response.status === 201 || response.status === 200) {
        // setComments((prev) => [...prev, comments]);
        window.location.reload();
        setNewComment("");
      }
    } catch (error) {
      console.error("Failed to submit comment", error);
    }
  };

  const handleEdit = () => {
    setEditModal(!editModal);
  };

  const handleDelete = () => {
    setDeleteModal(!deleteModal);
  };

  return (
    <>
      {deleteModal ? <DeletePost handleDelete={handleDelete} /> : null}
      {editModal ? <EditPost handleEdit={handleEdit} /> : null}
      <section className='container mx-auto w-full md:w-5/6 p-5'>
        <div className="mb-5">
          <button onClick={() => navigate(-1)} className="text-blue-600 text-lg font-medium mb-5">Вернуться</button>
        </div>
        <div className="flex-none lg:flex gap-5">
          <img src={`http://localhost:3000/images/${post.image}`} alt="image" className='w-full lg:w-2/4 xl:w-[600px] lg:h-72 xl:h-96' />
          <div className="w-full">
            <h2 className='font-medium text-xl py-2'>{post.title}</h2>
            <p className='text-md text-gray-600'>{post.description}</p>
            <dl className='my-5 text-gray-500 w-full'>
              <div className='py-1 border-b-2 flex justify-between'>
                <dt className='even:text-black empty:hidden'>Город</dt>
                <dd className='even:text-black empty:hidden w-2/4 text-right'>{post.city}</dd>
              </div>
              <div className='py-1 border-b-2 flex justify-between'>
                <dt className='even:text-black empty:hidden'>Адрес</dt>
                <dd className='even:text-black empty:hidden w-2/4 text-right'>{post.address}</dd>
              </div>
              <div className='py-1 border-b-2 flex justify-between'>
                <dt className='even:text-black empty:hidden'>Дата публикации</dt>
                <dd className='even:text-black empty:hidden w-2/4 text-right'>{post.date}</dd>
              </div>
            </dl>
            <div className="mt-5">
              <button
                onClick={toggleLike}
                className={`flex gap-2 rounded border-2 py-2 px-3 ${postLiked}`}
              >
                <div className="flex items-center gap-1">
                  {myLike ? <FavoriteIcon /> : <FavoriteBorderIcon className="text-blue-600" />}
                  <span>Нравится</span>
                </div>
                {likedPost.length}
              </button>
            </div>

            <div className='flex-none lg:flex lg:justify-between gap-5'>
              {auth.id === post.userId && (
                <>
                  <button onClick={handleEdit} className='w-full md:w-1/2 py-2 mt-2 border-2 border-blue-600 rounded text-white font-medium bg-blue-600 hover:bg-white hover:text-blue-600 ease-in-out duration-700 text-center'>
                    <div className="flex justify-center">
                      <EditIcon sx={{ fontSize: 24 }} />
                      <span className="">Редактировать</span>
                    </div>
                  </button>
                </>
              )}
              {auth.role === true || auth.id === post.userId ? (
                <button onClick={handleDelete} className='w-full md:w-1/2 py-2 mt-2 border-2 border-blue-600 rounded text-blue-600 font-medium hover:bg-red-600 hover:text-white hover:border-none ease-in-out duration-700 text-center'>
                  <div className="flex justify-center">
                    <DeleteOutlineIcon sx={{ fontSize: 24 }} />
                    <span className="">Удалить</span>
                  </div>
                </button>
              ) : null}
            </div>
          </div>
        </div>
        <div onClick={() => {navigate(`/user/${post.userId}`)}} className='flex justify-between items-center hover:bg-gray-200 ease-in-out duration-300 py-3 px-5 rounded-lg my-3 cursor-pointer'>
                <div className='flex gap-5 items-center'>
                  <img src={`http://localhost:3000/images/${avatar}`} className='size-16 rounded-full object-cover' alt="" />   
                  <h3 className='font-medium'>{author}</h3>   
              </div>
              <ArrowForwardIosIcon className='text-gray-600'/>
          </div>
        <div className="mt-10">
          <h3 className='font-medium text-lg'>Комментарии</h3>
          <div className="flex items-center justify-between gap-5 my-4">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Добавить комментарий..."
              className="w-full p-2 border rounded focus:outline-blue-700"
            />
            <button
              onClick={submitComment}
              className="w-40 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Отправить <SendIcon />
            </button>
          </div>
          
          <div className="mt-2">
            {comments.map((comment) => (
              <div key={comment.id} className="border-b py-2">
                <div className="flex items-center gap-2">
                  <img src={`http://localhost:3000/images/${comment.author.avatar}`} alt={comment.author.avatar} className="w-12 rounded-full" />
                <div>
                <p>{comment.author.name}</p>
                <p className="text-gray-800 mt-1">{comment.comment}</p>
                </div>
                </div>
              </div>
            ))}
          </div>
          
          
        </div>
      </section>
    </>
  );
}

export default Post;
