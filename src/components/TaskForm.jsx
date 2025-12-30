import { useState, useEffect } from 'react'
import './TaskForm.css'

function TaskForm({ task, onAdd, onUpdate, onClose, initialDate = null }) {
  const isEditing = !!task
  const [title, setTitle] = useState(task?.title || '')
  const [description, setDescription] = useState(task?.description || '')
  const [date, setDate] = useState(task?.date || initialDate || '')
  const [hasDate, setHasDate] = useState(!!task?.date || !!initialDate)

  useEffect(() => {
    if (task) {
      setTitle(task.title || '')
      setDescription(task.description || '')
      setDate(task.date || '')
      setHasDate(!!task.date)
    } else if (initialDate) {
      setDate(initialDate)
      setHasDate(true)
    }
  }, [task, initialDate])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      date: hasDate && date ? date : null
    }

    if (isEditing && onUpdate) {
      onUpdate(task.id, taskData)
    } else if (onAdd) {
      onAdd(taskData)
    }

    // Reset form
    setTitle('')
    setDescription('')
    setDate('')
    setHasDate(false)
    onClose()
  }

  return (
    <div className="form-overlay" onClick={onClose}>
      <div className="form-container" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <h2>{isEditing ? 'EDIT TASK' : 'NEW TASK'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">TITLE</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">DESCRIPTION</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional"
              rows="3"
            />
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={hasDate}
                onChange={(e) => setHasDate(e.target.checked)}
              />
              <span>DATE</span>
            </label>
            {hasDate && (
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="date-input"
                min={new Date().toISOString().split('T')[0]}
              />
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              CANCEL
            </button>
            <button type="submit" className="submit-btn">
              {isEditing ? 'UPDATE' : 'ADD'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskForm

