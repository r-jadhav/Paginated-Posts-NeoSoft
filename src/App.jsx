
import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [posts, setPosts] = useState([]);

      const fetchData = async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await response.json();
      setPosts(data);
    }

  useEffect(() => {
    fetchData();
  }, []);


  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 10

  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost)

  const totalPages = Math.ceil(posts.length / postsPerPage)

  return (
    <>
      <h1> Paginated Posts </h1>
      <ul className="card-container">
        {currentPosts.map(post => (
          <li key={post.id} className='card'>
            <h2>{post.title}</h2>
            <p>{post.body.substring(0, 100) + '...'}</p>
          </li>
        ))}
      </ul>


      <div style={{ marginTop: '20px' }}>

           <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
        >
          Prev
        </button>

        <span style={{ margin: '0 10px' }}>
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(prev => prev + 1)}
        >
          Next
        </button>
      </div>
    </>
  )
}

export default App
