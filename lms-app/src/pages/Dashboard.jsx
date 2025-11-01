import { Link } from 'react-router-dom'
import {
  announcements,
  courses,
  quickStats,
  upcomingEvents,
  user
} from '../data/courses'
import './Dashboard.css'

const Dashboard = () => {
  const featuredCourse = courses[0]

  return (
    <div className="dashboard">
      <header>
        <div>
          <p className="eyebrow">Welcome back, {user.name.split(' ')[0]}</p>
          <h1>Keep your learning streak alive</h1>
          <p className="subtitle">
            Make progress every day with personalized course recommendations and live
            sessions tailored to your goals.
          </p>
        </div>
        <Link to="/courses" className="cta">
          Explore Courses
        </Link>
      </header>

      <section className="quick-stats">
        {quickStats.map((stat) => (
          <div key={stat.id} className="stat">
            <span className="label">{stat.label}</span>
            <span className="value">{stat.value}</span>
          </div>
        ))}
      </section>

      <section className="columns">
        <article className="featured-course">
          <p className="eyebrow">Continue Learning</p>
          <h2>{featuredCourse.title}</h2>
          <p className="instructor">with {featuredCourse.instructor}</p>
          <p className="description">{featuredCourse.description}</p>
          <div className="progress">
            <div
              className="bar"
              style={{ width: `${featuredCourse.progress}%` }}
            />
            <span>{featuredCourse.progress}% complete</span>
          </div>
          <p className="next-lesson">
            Next up: <strong>{featuredCourse.nextLesson}</strong>
          </p>
          <Link to={`/courses/${featuredCourse.id}`} className="secondary">
            Go to course →
          </Link>
        </article>

        <aside className="announcements">
          <p className="eyebrow">Announcements</p>
          <ul>
            {announcements.map((announcement) => (
              <li key={announcement.id}>
                <h3>{announcement.title}</h3>
                <p>{announcement.body}</p>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="events">
        <p className="eyebrow">Upcoming</p>
        <div className="event-grid">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="event-card">
              <span className="event-type">{event.type}</span>
              <h3>{event.title}</h3>
              <p>{event.date}</p>
              <button>Save to calendar</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Dashboard
