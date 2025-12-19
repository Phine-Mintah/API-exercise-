import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ApiComp = () => {
  const [posts, setPosts] = useState([])

  const getPosts = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/todos"
      )
      setPosts(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getPosts()
  }, []) // 👈 IMPORTANT

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>
          <h1>{post.title}</h1>
          <img src={post.image} alt={post.title} />
          <p>Status: {post.completed ? "Done" : "Pending"}</p>
        </div>
      ))}
    </div>
  )
}

export default ApiComp
