
import { NavLink, useLocation } from 'react-router-dom'

import {
  House,
  Compass,
  MapPinned,
  BriefcaseBusiness,
} from 'lucide-react'

function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  const navItems = [
    { name: 'Home', path: '/', icon: House },
    { name: 'Explore', path: '/explore', icon: Compass },
    { name: 'Plan a Trip', path: '/plan-trip', icon: MapPinned },
    { name: 'My Trips', path: '/my-trips', icon: BriefcaseBusiness },
  ]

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

      </nav>
    </header>
  )
}

export default Navbar
