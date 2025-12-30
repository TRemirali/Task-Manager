import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import TaskList from './components/TaskList'
import CalendarView from './components/CalendarView'
import TaskForm from './components/TaskForm'
import './App.css'

function App() {
  // Load tasks from localStorage on initial load
  const loadTasks = () => {
    try {
      const savedTasks = localStorage.getItem('tasks')
      if (savedTasks) {
        return JSON.parse(savedTasks)
      }
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error)
    }
    return []
  }

  // Load theme from localStorage
  const loadTheme = () => {
    const savedTheme = localStorage.getItem('theme')
    return savedTheme || 'light'
  }

  // Load layout from localStorage
  const loadLayout = () => {
    const savedLayout = localStorage.getItem('layout')
    return savedLayout || 'single' // 'single' or 'split'
  }

  const [tasks, setTasks] = useState(loadTasks)
  const [view, setView] = useState('list') // 'list' or 'calendar'
  const [layout, setLayout] = useState(loadLayout) // 'single' or 'split'
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [formInitialDate, setFormInitialDate] = useState(null)
  const [isInitialized, setIsInitialized] = useState(false)
  const [theme, setTheme] = useState(loadTheme)

  // Save layout to localStorage
  useEffect(() => {
    localStorage.setItem('layout', layout)
  }, [layout])

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // Initialize from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks')
    if (savedTasks) {
      try {
        const parsed = JSON.parse(savedTasks)
        setTasks(parsed)
      } catch (error) {
        console.error('Error parsing saved tasks:', error)
      }
    }
    setIsInitialized(true)
  }, [])

  // Save tasks to localStorage (only after initialization)
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem('tasks', JSON.stringify(tasks))
      } catch (error) {
        console.error('Error saving tasks to localStorage:', error)
      }
    }
  }, [tasks, isInitialized])

  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      ...task,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTasks([...tasks, newTask])
  }

  const updateTask = (id, updatedTask) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, ...updatedTask } : task
    ))
    setEditingTask(null)
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const handleDateClick = (date) => {
    // Format date as YYYY-MM-DD for input
    const formattedDate = format(date, 'yyyy-MM-dd')
    setFormInitialDate(formattedDate)
    setShowForm(true)
  }

  return (
    <div className={`app ${layout === 'split' ? 'split-mode' : ''}`}>
      <header className="app-header">
        <div className="header-content">
          <h1>TASK</h1>
          <div className="header-actions">
            <button 
              className={`layout-toggle ${layout === 'split' ? 'active' : ''}`}
              onClick={() => setLayout(layout === 'split' ? 'single' : 'split')}
              title={layout === 'split' ? 'Single View' : 'Split View'}
            >
              {layout === 'split' ? '⊞' : '⊟'}
            </button>
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'light' ? '◐' : '◑'}
            </button>
          </div>
        </div>
      </header>

      <div className={`app-container ${layout === 'split' ? 'split-layout' : ''}`}>
        {layout === 'split' ? (
          <>
            <div className="split-left">
              <div className="split-header">LIST</div>
              <TaskList 
                tasks={tasks}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={setEditingTask}
              />
            </div>
            <div className="split-right">
              <CalendarView 
                tasks={tasks}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={setEditingTask}
                onDateClick={handleDateClick}
                compact={true}
              />
            </div>
          </>
        ) : (
          <>
            <div className="view-switcher">
              <button 
                className={view === 'list' ? 'active' : ''}
                onClick={() => setView('list')}
              >
                LIST
              </button>
              <div className="separator">|</div>
              <button 
                className={view === 'calendar' ? 'active' : ''}
                onClick={() => setView('calendar')}
              >
                CALENDAR
              </button>
            </div>

            {view === 'list' && (
              <TaskList 
                tasks={tasks}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={setEditingTask}
              />
            )}

            {view === 'calendar' && (
              <CalendarView 
                tasks={tasks}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={setEditingTask}
                onDateClick={handleDateClick}
              />
            )}
          </>
        )}

        <button 
          className="add-task-btn"
          onClick={() => setShowForm(true)}
          title="New Task"
        >
          +
        </button>
      </div>

      {showForm && (
        <TaskForm 
          onAdd={(task) => {
            addTask(task)
            setFormInitialDate(null)
          }}
          onClose={() => {
            setShowForm(false)
            setFormInitialDate(null)
          }}
          initialDate={formInitialDate}
        />
      )}

      {editingTask && (
        <TaskForm 
          task={editingTask}
          onUpdate={updateTask}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  )
}

export default App

