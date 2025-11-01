import { courses } from '../data/courses'
import './Assignments.css'

const allAssignments = courses.flatMap((course) =>
  course.assignments.map((assignment) => ({
    ...assignment,
    courseTitle: course.title,
    courseId: course.id,
    instructor: course.instructor
  }))
)

const Assignments = () => {
  return (
    <div className="assignments">
      <header>
        <div>
          <p className="eyebrow">Your workload</p>
          <h1>Assignments tracker</h1>
          <p className="subtitle">
            Stay organized with due dates, submission status, and instructor notes.
          </p>
        </div>
        <button className="cta">Submit new assignment</button>
      </header>

      <table>
        <thead>
          <tr>
            <th>Assignment</th>
            <th>Course</th>
            <th>Instructor</th>
            <th>Due</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {allAssignments.map((assignment) => (
            <tr key={assignment.id}>
              <td>{assignment.title}</td>
              <td>{assignment.courseTitle}</td>
              <td>{assignment.instructor}</td>
              <td>{assignment.dueDate}</td>
              <td>
                <span className={`status status-${assignment.status.toLowerCase()}`}>
                  {assignment.status}
                </span>
              </td>
              <td>
                <button className="ghost">Open</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Assignments
