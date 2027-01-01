
import { NavLink, useLocation, useNavigate } from 'react-router-dom'

import {
  House,
  Compass,
  MapPinned,
  BriefcaseBusiness,
  LogIn,
  UserPlus,
  LogOut,
  Sparkles,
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
      className={`flex w-full justify-center px-3 py-5 ${
        isHome
          ? 'absolute left-0 top-0 z-50 bg-transparent'
          : 'relative bg-[#f8f7ff]'
      }`}
    >
      <nav className="flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 rounded-3xl border border-white/15 bg-black/85 p-2 shadow-2xl shadow-black/30 backdrop-blur-xl sm:flex-nowrap sm:rounded-full">

        {/* BRAND LOGO */}
        <NavLink
          to="/"
          className="flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-lg font-bold text-white transition hover:scale-105"
          aria-label="TripGenie Home"
        >
          <Sparkles size={23} className="text-purple-400" />
          <span>
            Trip<span className="text-purple-400">Genie</span>
          </span>
        </NavLink>

        {/* MAIN NAVIGATION */}
        <div className="flex flex-wrap items-center justify-center gap-1">

          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/'}
                aria-label={item.name}
                className={({ isActive }) => `
                  group flex h-11 items-center justify-center gap-2
                  rounded-full px-3 text-white
                  transition-all duration-300 ease-in-out
                  ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-500/40'
                      : 'hover:scale-105 hover:bg-white/15'
                  }
                `}
              >
                <Icon
                  size={21}
                  strokeWidth={2.3}
                  className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                />

                <span className="hidden whitespace-nowrap text-sm font-medium sm:inline">
                  {item.name}
                </span>
              </NavLink>
            )
          })}

        </div>

        {/* AUTHENTICATION CONTROLS */}
        <div className="flex shrink-0 items-center gap-1">

          {!isAuthenticated ? (
            <>
              <NavLink
                to="/login"
                aria-label="Login"
                className="group flex h-11 items-center gap-2 rounded-full px-3 text-white transition-all duration-300 hover:scale-105 hover:bg-white/15"
              >
                <LogIn size={20} />

                <span className="hidden text-sm sm:inline">
                  Login
                </span>
              </NavLink>

              <NavLink
                to="/register"
                aria-label="Register"
                className="flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-3 text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-105"
              >
                <UserPlus size={20} />

                <span className="hidden text-sm sm:inline">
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
                className="group flex h-11 items-center gap-2 rounded-full px-3 text-white transition-all duration-300 hover:scale-105 hover:bg-red-500/20"
              >
                <LogOut size={20} />

                <span className="hidden text-sm sm:inline">
                  Logout
                </span>
              </button>
            </>
          )}

        </div>

      </nav>
    </header>
  )
}

export default Navbar
