import { useState } from 'react'
import { format } from 'date-fns'
import { tr } from 'date-fns/locale'
import './TaskItem.css'

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => {
      onDelete(task.id)
    }, 300)
  }

  return (
    <div 
      className={`task-item ${task.completed ? 'completed' : ''} ${isDeleting ? 'deleting' : ''}`}
    >
      <div className="task-content">
        <label className="checkbox-container">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="task-checkbox"
          />
          <span className="checkmark">
            {task.completed && <span className="check-icon">×</span>}
          </span>
        </label>
        
        <div className="task-text" onClick={() => !task.completed && onEdit && onEdit(task)}>
          <span className={`task-title ${task.completed ? 'strikethrough' : ''}`}>
            {task.title}
          </span>
          {task.description && (
            <span className={`task-description ${task.completed ? 'strikethrough' : ''}`}>
              {task.description}
            </span>
          )}
          {task.date && (
            <span className="task-date">
              {format(new Date(task.date), 'd MMM yyyy', { locale: tr })}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        {onEdit && !task.completed && (
          <button 
            className="edit-btn"
            onClick={() => onEdit(task)}
            aria-label="Düzenle"
          >
            EDIT
          </button>
        )}
        <button 
          className="delete-btn"
          onClick={handleDelete}
          aria-label="Sil"
        >
          ×
        </button>
      </div>
    </div>
  )
}

export default TaskItem

