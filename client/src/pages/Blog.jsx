import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { blog_data, comments_data } from '../assets/assets';
import Navbar from '../components/Navbar';
import Moment from 'moment';
import Footer from '../components/Footer';
import { assets } from '../assets/assets';
import Loader from '../components/Loader';
import { useAppContext } from '../context/AppContext';


function Blog() {

  const { id } = useParams();

  const {axios} = useAppContext()

  const [data, setData] = useState(null)
 // const blog = blog_data.find((b) => b._id === id);
  const [comments, setComments] = useState([]);

  const [name, setName] = useState('');
  const [content, setContent] = useState('');

  const fetchBlogData = async () =>{
    try{
      const {data} = await axios.get(`/api/blog/${id}`)
      data.success ? setData(data.blog) : toast.error(data.message)
    }catch (error) {
      toast.error(error.message)
    }
  }

  const fetchComments = async () => {
    //setComments(comments_data);
    try{
      const {data} = await axios.post('/api/blog/comments', {blogId: id})
      if(data.success){
        setComments(data.message);
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    try{
      const { data } = await axios.post('/api/blog/add-comment', {blog: id, name, content});
      if(data.success){
        toast.success(data.message)
        setName('')
        setContent('')
      }else{
        toast.error(data.message);
      }
    }catch (error){
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchComments()
    fetchComments()
  }, []);

  if (!blog) {
    return <div className="text-center py-10 text-red-500">Blog not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 text-gray-800">
      <Navbar />

      <div className='text-center mt-20 text-gray-500'>
        <p className='text-primary py-4 font-medium'>Published on {Moment(blog.createdAt).format('MMMM Do YYYY')}</p>
        <h1 className="text-3xl sm:text-5xl font-semibold mb-4 max-w-2xl mx-auto text-gray-800">{blog.title}</h1>
        <h2 className="text-lg font-medium text-gray-600 mb-2">{blog.subTitle}</h2>
        <p className="text-sm text-gray-400">Michael Brown</p>
      </div>

      <div className="mt-10">
        <img src={blog.image} alt={blog.title} className="w-full h-64 object-cover rounded-lg mb-6 shadow" />

        <div
          className="text-gray-700 leading-relaxed space-y-4 mb-4"
          dangerouslySetInnerHTML={{ __html: blog.description }}
        ></div>

        <span className="inline-block mt-4 px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
          {blog.category}
        </span>
      </div>

      {/* Comments */}
      <div className="mt-12">
        <p className="text-xl font-semibold mb-4">Comments ({comments.length})</p>
        <div className="space-y-6">
          {comments.map((item, index) => (
            <div key={index} className="bg-gray-100 p-4 rounded-lg shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <img src={item.profile || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"} alt="" className="w-8 h-8 rounded-full" />
                <p className="font-medium">{item.name}</p>
              </div>
              <p className="text-sm text-gray-700 mb-1">{item.content}</p>
              <div className="text-xs text-gray-500">{Moment(item.createdAt).fromNow()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Comment Form */}
      <div className="mt-12">
        <p className="text-xl font-semibold mb-4">Add your comment</p>
        <form onSubmit={addComment} className='flex flex-col items-start gap-4 max-w-lg'>
          <input onChange={(e)=> setName(e.target.value)} value={name}
            type="text"
            placeholder='Name'
            required
            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-primary/50'
          />

          <textarea onChange={(e)=> setContent(e.target.value)} value={content}
            required
            placeholder='Comment'
            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-primary/50'
            rows="4"
          ></textarea>

          <button
            type='submit'
            className='px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-primary/80 transition cursor-pointer'
          >
            Submit
          </button>
        </form>
      </div>

      <div className='my-24 max-w-3xl mx-auto'>
        <p className='font-semibold my-4'>Share this article on social media</p>
        <div className='flex'>
          <img src={assets.facebook_icon} width={50} alt="" />
          <img src={assets.twitter_icon} width={50} alt="" />
          <img src={assets.googleplus_icon} width={50} alt="" />
          </div>     
      </div>
        <Footer/>
      
    </div>
  );
}

export default Blog;
