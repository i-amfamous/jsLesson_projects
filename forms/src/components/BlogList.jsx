const BlogList = ({blogs, title, handleblog}) => {
    // const { blogs } = props
    // const title = props.title
  return (
    <>
    <h1>{ title }</h1>
    {blogs.map((blog) => (
      <div className = "blog-preview" key={blog.id}>
        <h2>{ blog.title }</h2>
        <p>Written by {blog.author}</p>
        <button onClick = {() => handleblog(blog.id)}>Delete Blog</button>
      </div>
   ))}
    </>
  )
}

export default BlogList