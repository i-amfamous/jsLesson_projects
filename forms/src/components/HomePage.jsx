import { useState, useEffect } from 'react'
import './HomePage.css'
import BlogList from './BlogList';

const HomePage = () => {
  const [blogs, setBlogs] = useState([
    { title: 'My new website', body: 'lorem ipsum...', author: 'mario', id: 1 },
    { title: 'Welcome party!', body: 'lorem ipsum...', author: 'yoshi', id: 2 },
    { title: 'Web dev top tips', body: 'lorem ipsum...', author: 'mario', id: 3 },
  ]);

  const handleblog = (id) => {
    const newBlogs = blogs.filter(blog => blog.id !== id);
    setBlogs(newBlogs);

  }
  useEffect(() => {
    console.log('Use Effect Running')
    console.log(blogs)
  })

  return (
   <div className="home">
   <BlogList blogs={blogs}  title = "Latest Blogs"/>
   <BlogList blogs={blogs.filter((blog) => blog.author === 'mario')}  title = "Mario's Blogs" handleblog={handleblog}/>
   </div>
  )
}

export default HomePage