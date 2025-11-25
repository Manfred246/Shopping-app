import { useState } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([
    { id: 1, text: 'Первая позиция', date: new Date().toLocaleString() },
    { id: 2, text: 'Вторая позиция', date: new Date().toLocaleString() },
    { id: 3, text: 'Третья позиция', date: new Date().toLocaleString() }
  ])

  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (inputValue.trim() === '') {
      alert('Пожалуйста, введите текст')
      return
    }

    const newPost = {
      id: Date.now(),
      text: inputValue,
      date: new Date().toLocaleString()
    }

    setPosts([newPost, ...posts])
    setInputValue('')
  }

  const handleDelete = (id) => {
    setPosts(posts.filter(post => post.id !== id))
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Список Покупок</h1>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Введите название позиции..."
            className="input"
          />
          <button type="submit" className="button">
            Добавить
          </button>
        </form>
      </header>

      <div className="posts-list">
        {posts.map((post) => (
          <div key={post.id} className="post-item">
            <div className="post-content">
              <p className="post-text">{post.text}</p>
              <span className="post-date">{post.date}</span>
            </div>
            <button
              onClick={() => handleDelete(post.id)}
              className="delete-button"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App