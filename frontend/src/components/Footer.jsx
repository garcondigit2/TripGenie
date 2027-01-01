
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">

        <div>
          <h2 className="text-2xl font-bold">
            Trip<span className="text-purple-400">Genie</span>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
            Discover destinations and create personalized
            travel experiences with the power of AI.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/" className="hover:text-purple-400">Home</Link>
            <Link to="/explore" className="hover:text-purple-400">Explore</Link>
            <Link to="/plan-trip" className="hover:text-purple-400">Plan a Trip</Link>
            <Link to="/my-trips" className="hover:text-purple-400">My Trips</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Connect With Us</h3>
          <div className="flex gap-4 text-sm text-slate-400">
            <a href="https://github.com">GitHub</a>
            <a href="https://instagram.com">Instagram</a>
            <a href="https://linkedin.com">LinkedIn</a>
          </div>
        </div>

      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} TripGenie. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
