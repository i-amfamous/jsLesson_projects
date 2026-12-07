import "./HomePage.css"
import { useState } from 'react'

const HomePage = () => {

    const [name, setName] = useState('Amos Nganbe')
    const [age, setAge] = useState(20)
  

  const changeName = () => {
    setName('King Famous')
    setAge(25)
  }

  return (
    <>
    {/* <form action="POST">
      <label htmlFor="name">Name</label>
      <input type="text" name="name" id="name" />
      <label htmlFor="email">Email</label>
      <input type="email" name="email" id="email" />
      <label htmlFor="password">Password</label>
      <input type="password" name="password" id="password" />
      <button type="submit">Submit</button>
    </form>

    <div className="showDataCollected">
      <h1>Greetings</h1>
      <h2 className="feedBack">Hello, John!</h2>
    </div> */}

    <div>
      <h1>{ name }</h1>
      <p>{name} is {age} years old.</p>
      <button onClick={changeName}>Change Name</button>
    </div>
    </>
  )
}

export default HomePage