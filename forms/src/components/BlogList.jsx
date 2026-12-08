const BlogList = ({blogs, title}) => {
    // const { blogs } = props
    // const title = props.title
  return (
    <>
    <h1>{ title }</h1>
    {blogs.map((blog) => (
      <div className = "blog-preview" key={blog.id}>
        <h2>{ blog.title }</h2>
        <p>Written by {blog.author}</p>
      </div>
   ))}
    </>
  )
}

export default BlogList