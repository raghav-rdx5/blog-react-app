import React from 'react'

const App = () => {
  return (
    <div>
      <h1>AI BLOG</h1>
      <ul>  
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      // create form
      <form>
        <label htmlFor="title">Title</label>
        <input type="text" id="title" name="title" />
        <label htmlFor="content">Content</label>
        <textarea id="content" name="content"></textarea>
        <button type="submit">Submit</button>
      </form>
      </div>
  )
}

export default App