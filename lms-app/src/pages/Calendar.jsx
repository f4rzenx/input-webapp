import './Calendar.css'

const mockEvents = [
  { id: 'cal1', title: 'Design Critique', date: 'Aug 18', time: '10:00 AM' },
  { id: 'cal2', title: 'Sprint Planning', date: 'Aug 19', time: '1:00 PM' },
  { id: 'cal3', title: 'Mentor Session', date: 'Aug 21', time: '4:00 PM' }
]

const Calendar = () => {
  return (
    <div className="calendar">
      <header>
        <div>
          <p className="eyebrow">Schedule</p>
          <h1>Week at a glance</h1>
          <p className="subtitle">
            Sync your learning time with live sessions, mentor hours, and personal
            goals.
          </p>
        </div>
        <button className="cta">Sync calendar</button>
      </header>
      <div className="grid">
        {mockEvents.map((event) => (
          <div key={event.id} className="event">
            <span className="date">{event.date}</span>
            <h2>{event.title}</h2>
            <p>{event.time}</p>
            <button className="ghost">Add reminder</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Calendar
