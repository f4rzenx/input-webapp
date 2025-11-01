import { Link, NavLink } from 'react-router-dom'
import { primaryNav, user } from '../data/courses'
import './Layout.css'

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <aside className="sidebar">
        <Link to="/" className="logo">
          LearnSphere
        </Link>
        <nav>
          <ul>
            {primaryNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'
                  }
                  end={item.to === '/'}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="profile-card">
          <img src={user.avatarUrl} alt={user.name} />
          <div>
            <p className="name">{user.name}</p>
            <p className="role">{user.role}</p>
          </div>
        </div>
      </aside>
      <main className="content">{children}</main>
    </div>
  )
}

export default Layout
