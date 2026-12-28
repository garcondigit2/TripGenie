
import { NavLink, useLocation, useNavigate } from 'react-router-dom'

import {
  House,
  Compass,
  MapPinned,
  BriefcaseBusiness,
  LogIn,
  UserPlus,
  LogOut,
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const { user, isAuthenticated, logout } = useAuth()

  const isHome = location.pathname === '/'

  const navItems = [
    { name: 'Home', path: '/', icon: House },
    { name: 'Explore', path: '/explore', icon: Compass },
    { name: 'Plan a Trip', path: '/plan-trip', icon: MapPinned },
    { name: 'My Trips', path: '/my-trips', icon: BriefcaseBusiness },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header
      className={`flex w-full justify-center px-4 py-5 ${
        isHome
          ? 'absolute left-0 top-0 z-50 bg-transparent'
          : 'relative bg-[#f8f7ff]'
      }`}
    >
      <nav className="flex items-center gap-2 rounded-full border border-white/15 bg-black/85 p-2 shadow-2xl shadow-black/30 backdrop-blur-xl">

        {navItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              aria-label={item.name}
              className={({ isActive }) => `
                group flex h-12 items-center justify-center gap-2
                rounded-full px-4 text-white
                transition-all duration-300 ease-in-out
                ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-500/40'
                    : 'hover:scale-105 hover:bg-white/15'
                }
              `}
            >
              <Icon
                size={23}
                strokeWidth={2.3}
                className="shrink-0 transition-transform duration-300 group-hover:scale-110"
              />

              <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-300 group-hover:max-w-28 group-hover:opacity-100">
                {item.name}
              </span>
            </NavLink>
          )
        })}

        {!isAuthenticated ? (
          <>
            <NavLink
              to="/login"
              aria-label="Login"
              className="group flex h-12 items-center gap-2 rounded-full px-4 text-white transition-all duration-300 hover:scale-105 hover:bg-white/15"
            >
              <LogIn size={21} />

              <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-all duration-300 group-hover:max-w-20 group-hover:opacity-100">
                Login
              </span>
            </NavLink>

            <NavLink
              to="/register"
              aria-label="Register"
              className="group flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-105"
            >
              <UserPlus size={21} />

              <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-all duration-300 group-hover:max-w-24 group-hover:opacity-100">
                Register
              </span>
            </NavLink>
          </>
        ) : (
          <>
            <span className="hidden max-w-28 truncate px-2 text-sm font-medium text-white sm:block">
              Hi, {user?.name}
            </span>

            <button
              onClick={handleLogout}
              aria-label="Logout"
              className="group flex h-12 items-center gap-2 rounded-full px-4 text-white transition-all duration-300 hover:scale-105 hover:bg-red-500/20"
            >
              <LogOut size={21} />

              <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-all duration-300 group-hover:max-w-20 group-hover:opacity-100">
                Logout
              </span>
            </button>
          </>
        )}

      </nav>
    </header>
  )
}

export default Navbar
