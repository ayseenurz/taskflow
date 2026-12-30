
import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import { getCalendarDays } from "../utils/calendar";
import "./Calendar.css";

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Calendar() {
  const { tasks } = useTasks();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const calendarDays = getCalendarDays(year, month);

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const today = formatDate(new Date());

  const goToPreviousMonth = () => {
    const newDate = new Date(year, month - 1, 1);
    setCurrentDate(newDate);
    setSelectedDate(formatDate(newDate));
  };

  const goToNextMonth = () => {
    const newDate = new Date(year, month + 1, 1);
    setCurrentDate(newDate);
    setSelectedDate(formatDate(newDate));
  };

  const goToToday = () => {
    const newDate = new Date();
    setCurrentDate(newDate);
    setSelectedDate(formatDate(newDate));
  };

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Seçili güne ait görevleri bul
  const selectedTasks = tasks.filter(
    (task) => task.dueDate === selectedDate
  );

  return (
    <main className="main-content calendar-page">
      <div className="calendar-header">
        <div>
          <h1>Calendar</h1>
          <p>Manage your schedule and tasks.</p>
        </div>

        <div className="calendar-navigation">
          <button onClick={goToPreviousMonth} aria-label="Previous month">
            ←
          </button>

          <h2>{monthName}</h2>

          <button onClick={goToNextMonth} aria-label="Next month">
            →
          </button>

          <button className="today-button" onClick={goToToday}>
            Today
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        {weekDays.map((day, index) => (
          <div
            className={`calendar-weekday ${
              index >= 5 ? "weekend-heading" : ""
            }`}
            key={day}
          >
            {day}
          </div>
        ))}

        {calendarDays.map((date) => {
          const dateKey = formatDate(date);

          const isCurrentMonth = date.getMonth() === month;

          const isWeekend =
            date.getDay() === 0 || date.getDay() === 6;

          const isToday = dateKey === today;
          const isSelected = dateKey === selectedDate;

          // Bu güne ait görevleri bul
          const dayTasks = tasks.filter(
            (task) => task.dueDate === dateKey
          );

          const classNames = [
            "calendar-day",
            !isCurrentMonth && "outside-month",
            isWeekend && "weekend",
            isToday && "today",
            isSelected && "selected-day",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div
              className={classNames}
              key={dateKey}
              onClick={() => setSelectedDate(dateKey)}
            >
              <span className="calendar-day-number">
                {date.getDate()}
              </span>

              <div className="calendar-day-tasks">
                {dayTasks.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    className={`calendar-task ${
                      task.completed ? "completed-task" : ""
                    }`}
                    title={task.title}
                  >
                    {task.title}
                  </div>
                ))}

                {dayTasks.length > 3 && (
                  <span className="more-tasks">
                    +{dayTasks.length - 3} more
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <section className="selected-date-section">
        <h2>
          Tasks for{" "}
          {new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
            "en-US",
            {
              day: "numeric",
              month: "long",
              year: "numeric",
            }
          )}
        </h2>

        {selectedTasks.length === 0 ? (
          <p className="empty-calendar-message">
            No tasks scheduled for this day.
          </p>
        ) : (
          <div className="selected-task-list">
            {selectedTasks.map((task) => (
              <div className="selected-task-card" key={task.id}>
                <div className="selected-task-info">
                  <span
                    className={`task-status-dot ${
                      task.completed ? "status-completed" : ""
                    }`}
                  />

                  <div>
                    <h3 className={task.completed ? "task-done" : ""}>
                      {task.title}
                    </h3>
                    <p>{task.category} · {task.priority}</p>
                  </div>
                </div>

                <span
                  className={`selected-task-status ${
                    task.completed ? "status-label-completed" : ""
                  }`}
                >
                  {task.completed ? "Completed" : "In Progress"}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Calendar;
