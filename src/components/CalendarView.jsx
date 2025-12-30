import { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'
import { tr } from 'date-fns/locale'
import TaskItem from './TaskItem'
import './CalendarView.css'

function CalendarView({ tasks, onToggle, onDelete, onEdit, compact = false, onDateClick }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Get first day of week for the month
  const firstDayOfWeek = monthStart.getDay()
  const daysBeforeMonth = Array.from({ length: firstDayOfWeek }, (_, i) => null)

  const getTasksForDate = (date) => {
    if (!date) return []
    return tasks.filter(task => {
      if (!task.date) return false
      return isSameDay(new Date(task.date), date)
    })
  }

  const selectedDateTasks = selectedDate ? getTasksForDate(selectedDate) : []

  const goToPreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1))
    setSelectedDate(null)
  }

  const goToNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1))
    setSelectedDate(null)
  }

  const goToToday = () => {
    setCurrentDate(new Date())
    setSelectedDate(new Date())
  }

  return (
    <div className={`calendar-view ${compact ? 'compact' : ''}`}>
      {!compact && (
        <>
          <div className="calendar-header">
            <button className="nav-btn" onClick={goToPreviousMonth}>‹</button>
            <h2 className="month-title">
              {format(currentDate, 'MMMM yyyy', { locale: tr })}
            </h2>
            <button className="nav-btn" onClick={goToNextMonth}>›</button>
          </div>

          <button className="today-btn" onClick={goToToday}>
            TODAY
          </button>
        </>
      )}
      
      {compact && (
        <div className="calendar-header">
          <button className="nav-btn" onClick={goToPreviousMonth}>‹</button>
          <h2 className="month-title">
            {format(currentDate, 'MMMM yyyy', { locale: tr })}
          </h2>
          <button className="nav-btn" onClick={goToNextMonth}>›</button>
        </div>
      )}

      <div className="calendar-grid">
        <div className="weekday-header">
          {['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map(day => (
            <div key={day} className="weekday">{day}</div>
          ))}
        </div>

        <div className="calendar-days">
          {daysBeforeMonth.map((_, index) => (
            <div key={`empty-${index}`} className="calendar-day empty"></div>
          ))}
          
          {daysInMonth.map(day => {
            const dayTasks = getTasksForDate(day)
            const incompleteTasks = dayTasks.filter(t => !t.completed)
            const isToday = isSameDay(day, new Date())
            const isSelected = selectedDate && isSameDay(day, selectedDate)
            
            const handleDayClick = (e) => {
              // Select the date first
              setSelectedDate(day)
              // Then open form to add task for this date
              if (onDateClick) {
                onDateClick(day)
              }
            }

            return (
              <div
                key={day.toISOString()}
                className={`calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${dayTasks.length > 0 ? 'has-tasks' : ''}`}
                onClick={handleDayClick}
                title={onDateClick ? "Click to add task" : "Click to select"}
              >
                <span className="day-number">{format(day, 'd')}</span>
                {incompleteTasks.length > 0 && (
                  <div className="day-tasks">
                    {incompleteTasks.slice(0, 2).map(task => (
                      <div key={task.id} className="day-task-title" title={task.title}>
                        {task.title.length > 8 ? task.title.substring(0, 8) + '...' : task.title}
                      </div>
                    ))}
                    {incompleteTasks.length > 2 && (
                      <div className="day-task-more">+{incompleteTasks.length - 2}</div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {selectedDate && !compact && (
        <div className="selected-date-tasks">
          <div className="selected-date-header">
            <h3 className="selected-date-title">
              {format(selectedDate, 'd MMM yyyy', { locale: tr }).toUpperCase()}
            </h3>
            {onDateClick && (
              <button 
                className="add-task-for-date-btn"
                onClick={() => onDateClick(selectedDate)}
                title="Add task for this date"
              >
                +
              </button>
            )}
          </div>
          {selectedDateTasks.length === 0 ? (
            <p className="no-tasks-message">NO TASKS</p>
          ) : (
            <div className="tasks">
              {selectedDateTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default CalendarView

