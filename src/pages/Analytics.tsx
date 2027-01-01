import {
  getCompletionRate,
  getWeeklyStats,
  getCategoryStats,
} from "../utils/analytics";

import { useTasks } from "../context/TaskContext";

import "./Analytics.css";

function Analytics() {
  const { tasks } = useTasks();

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  const completionRate = getCompletionRate(tasks);
  const weeklyStats = getWeeklyStats(tasks);
  const categoryStats = getCategoryStats(tasks);

  const maxWeeklyCompleted = Math.max(
    ...weeklyStats.map((day) => day.completed),
    1,
  );

  return (
    <main className="analytics-page">
      <header className="analytics-page-header">
        <div>
          <h1>Analytics</h1>
          <p>Understand your productivity and track your progress.</p>
        </div>
      </header>

      {/* Overview Cards */}
      <section className="analytics-section">
        <div className="analytics-section-header">
          <div>
            <h2>Productivity Overview</h2>
            <p>A quick overview of your task progress.</p>
          </div>
        </div>

        <div className="analytics-cards">
          <div className="analytics-card">
            <div className="analytics-card-header">
              <span>Completion Rate</span>
              <span className="analytics-icon purple-icon">%</span>
            </div>

            <h3>{completionRate}%</h3>

            <div className="analytics-progress">
              <div
                className="analytics-progress-fill"
                style={{ width: `${completionRate}%` }}
              />
            </div>

            <p>Percentage of completed tasks</p>
          </div>

          <div className="analytics-card">
            <div className="analytics-card-header">
              <span>Completed Tasks</span>
              <span className="analytics-icon green-icon">✓</span>
            </div>

            <h3>{completedCount}</h3>
            <p>Successfully completed tasks</p>
          </div>

          <div className="analytics-card">
            <div className="analytics-card-header">
              <span>Pending Tasks</span>
              <span className="analytics-icon orange-icon">◷</span>
            </div>

            <h3>{pendingCount}</h3>
            <p>Tasks waiting to be completed</p>
          </div>
        </div>
      </section>

      {/* Weekly Productivity */}
      <section className="weekly-productivity-section">
        <div className="weekly-section-header">
          <div>
            <h2>Weekly Productivity</h2>
            <p>Track your completed tasks throughout the week.</p>
          </div>
        </div>

        <div className="weekly-chart">
          {weeklyStats.map((day) => {
            const barHeight = (day.completed / maxWeeklyCompleted) * 100;

            return (
              <div className="weekly-chart-item" key={day.day}>
                <span className="weekly-chart-count">{day.completed}</span>

                <div className="weekly-chart-bar-container">
                  <div
                    className="weekly-chart-bar"
                    style={{
                      height: `${Math.max(barHeight, 3)}%`,
                    }}
                  />
                </div>

                <span className="weekly-chart-day">{day.day}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Category Distribution */}
      <section className="category-distribution-section">
        <div className="category-section-header">
          <div>
            <h2>Category Distribution</h2>
            <p>See how your tasks are distributed across categories.</p>
          </div>

          <span className="category-total">{tasks.length} Total Tasks</span>
        </div>

        <div className="category-list">
          {categoryStats.map((item) => {
            const percentage =
              tasks.length === 0
                ? 0
                : Math.round((item.total / tasks.length) * 100);

            return (
              <div className="category-item" key={item.category}>
                <div className="category-item-header">
                  <div className="category-name">
                    <span
                      className={`category-dot ${item.category.toLowerCase()}-dot`}
                    />
                    <span>{item.category}</span>
                  </div>

                  <span className="category-count">{item.total} tasks</span>
                </div>

                <div className="category-progress">
                  <div
                    className={`category-progress-fill ${item.category.toLowerCase()}-fill`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <div className="category-item-footer">
                  <span>{percentage}% of all tasks</span>
                  <span>{item.completed} completed</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Analytics;
