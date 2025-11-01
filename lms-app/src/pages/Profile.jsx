import { user } from '../data/courses'
import './Profile.css'

const Profile = () => {
  return (
    <div className="profile">
      <header>
        <img src={user.avatarUrl} alt={user.name} />
        <div>
          <p className="eyebrow">Profile</p>
          <h1>{user.name}</h1>
          <p className="subtitle">{user.role}</p>
        </div>
        <button className="ghost">Edit profile</button>
      </header>

      <section className="achievements">
        <h2>Achievements</h2>
        <div className="badges">
          {user.achievements.map((achievement) => (
            <span key={achievement.id}>{achievement.label}</span>
          ))}
        </div>
      </section>

      <section className="preferences">
        <h2>Learning preferences</h2>
        <div className="card">
          <p>Preferred study time</p>
          <span>Morning</span>
        </div>
        <div className="card">
          <p>Weekly time goal</p>
          <span>6 hours</span>
        </div>
      </section>
    </div>
  )
}

export default Profile
