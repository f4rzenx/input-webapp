import { Link } from 'react-router-dom'
import { courses } from '../data/courses'
import './Courses.css'

const Courses = () => {
  return (
    <div className="courses">
      <header>
        <div>
          <p className="eyebrow">Browse Catalog</p>
          <h1>Continue your learning path</h1>
          <p className="subtitle">
            Pick up where you left off or jump into a new skill track.
          </p>
        </div>
        <div className="actions">
          <button className="ghost">Filter</button>
          <button className="cta">Create new track</button>
        </div>
      </header>

      <div className="grid">
        {courses.map((course) => (
          <article key={course.id} className="course-card">
            <div
              className="cover"
              style={{ background: `linear-gradient(145deg, ${course.coverColor}, #0f172a)` }}
            >
              <span className="category">{course.category}</span>
              <h2>{course.title}</h2>
              <p>with {course.instructor}</p>
            </div>
            <div className="meta">
              <div className="progress">
                <div className="bar" style={{ width: `${course.progress}%` }} />
              </div>
              <span>{course.progress}% complete</span>
            </div>
            <Link to={`/courses/${course.id}`} className="link">
              View syllabus
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Courses
