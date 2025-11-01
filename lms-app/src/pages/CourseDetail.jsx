import { useParams, Link } from 'react-router-dom'
import { courses } from '../data/courses'
import './CourseDetail.css'

const CourseDetail = () => {
  const { courseId } = useParams()
  const course = courses.find((item) => item.id === courseId)

  if (!course) {
    return (
      <div className="course-detail">
        <h1>Course not found</h1>
        <Link to="/courses" className="cta">
          Back to courses
        </Link>
      </div>
    )
  }

  return (
    <div className="course-detail">
      <header>
        <div>
          <p className="eyebrow">Course</p>
          <h1>{course.title}</h1>
          <p className="subtitle">with {course.instructor}</p>
        </div>
        <div className="buttons">
          <button className="ghost">Share</button>
          <button className="cta">Resume</button>
        </div>
      </header>

      <section className="overview">
        <article>
          <h2>About this course</h2>
          <p>{course.description}</p>
        </article>
        <aside>
          <div className="progress">
            <div className="bar" style={{ width: `${course.progress}%` }} />
          </div>
          <span>{course.progress}% complete</span>
          <p className="next-lesson">
            Next lesson: <strong>{course.nextLesson}</strong>
          </p>
        </aside>
      </section>

      <section className="modules">
        <div className="section-header">
          <h2>Modules</h2>
          <button className="ghost">Download syllabus</button>
        </div>
        <ul>
          {course.modules.map((module) => (
            <li key={module.id}>
              <div>
                <span className="title">{module.title}</span>
                <span className="duration">{module.duration}</span>
              </div>
              <button>Start</button>
            </li>
          ))}
        </ul>
      </section>

      <section className="assignments">
        <div className="section-header">
          <h2>Assignments</h2>
          <Link to="/assignments" className="ghost">
            View all
          </Link>
        </div>
        <ul>
          {course.assignments.map((assignment) => (
            <li key={assignment.id}>
              <div>
                <p className="title">{assignment.title}</p>
                <p className={`status status-${assignment.status.toLowerCase()}`}>
                  {assignment.status}
                </p>
              </div>
              <p className="due">Due {assignment.dueDate}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default CourseDetail
