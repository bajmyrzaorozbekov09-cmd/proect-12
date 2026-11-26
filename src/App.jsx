
import React, { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Learn React',
      description: 'Practice React components',
      completed: false
    },
    {
      id: 2,
      title: 'Create Website',
      description: 'Build my first React project',
      completed: true
    }
  ])

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function addTask() {
    if (title.trim() === '') return

    const newTask = {
      id: Date.now(),
      title: title,
      description: description,
      completed: false
    }

    setTasks([...tasks, newTask])

    setTitle('')
    setDescription('')
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">PRO TASK</h2>

        <nav>
          <p>MENU</p>
          <a className="active">🏠 Dashboard</a>
          <a>📋 My Tasks</a>
          <a>⭐ Important</a>
          <a>✅ Completed</a>
        </nav>

        <div className="profile">
          <h3>My Profile</h3>
          <p>Frontend Developer</p>
        </div>
      </aside>

      <main className="main">
        <header className="header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Let's be productive.</p>
          </div>
        </header>

        <section className="stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h1>{tasks.length}</h1>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <h1>{tasks.filter(task => task.completed).length}</h1>
          </div>

          <div className="stat-card">
            <h3>In Progress</h3>
            <h1>{tasks.filter(task => !task.completed).length}</h1>
          </div>
        </section>

        <section className="tasks">
          <h2>Add New Task</h2>

          <input
            type="text"
            placeholder="Task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="add-btn" onClick={addTask}>
            + Add Task
          </button>

          <h2 style={{ marginTop: 30 }}>My Tasks</h2>

          {tasks.map(task => (
            <div className="task-card" key={task.id}>
              <div>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
              </div>

              <span>
                {task.completed ? 'Completed' : 'In Progress'}
              </span>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}

export default App
