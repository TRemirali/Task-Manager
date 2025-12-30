import TaskItem from './TaskItem'
import './TaskList.css'

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  // Sort tasks: no date first, then by date (earliest first)
  const sortTasks = (taskList) => {
    return [...taskList].sort((a, b) => {
      // Tasks without date come first
      if (!a.date && !b.date) return 0
      if (!a.date) return -1
      if (!b.date) return 1
      
      // Tasks with date sorted by date (earliest first)
      return new Date(a.date) - new Date(b.date)
    })
  }

  const incompleteTasks = sortTasks(tasks.filter(task => !task.completed))
  const completedTasks = sortTasks(tasks.filter(task => task.completed))

  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks</p>
        </div>
      ) : (
        <>
          {incompleteTasks.length > 0 && (
            <div className="task-section">
              <div className="tasks">
                {incompleteTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                  />
                ))}
              </div>
            </div>
          )}

          {completedTasks.length > 0 && (
            <div className="task-section">
              <div className="tasks completed-tasks">
                {completedTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default TaskList

