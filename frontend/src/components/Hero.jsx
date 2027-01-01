
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  MapPin,
  CalendarDays,
  Users,
  Sparkles,
  Search,
  ArrowRight,
  Plane,
  Star,
} from 'lucide-react'

function Hero() {
  const navigate = useNavigate()

  const [destination, setDestination] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [travellers, setTravellers] = useState('1')

  const handleExplore = () => {
    if (!destination.trim()) {
      alert('Please enter your destination!')
      return
    }

    if (!travelDate) {
      alert('Please select your travel date!')
      return
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const selectedDate = new Date(`${travelDate}T00:00:00`)

    if (selectedDate < today) {
      alert('Please select a future date!')
      return
    }

    // Pass Home page details to TripPlanner
    navigate('/plan-trip', {
      state: {
        tripDetails: {
          destination: destination.trim(),
          travelDate,
          travellers,
        },
      },
    })
  }

  return (
    <section
      className="relative flex min-h-[680px] items-center justify-center overflow-hidden bg-cover bg-center px-5 pb-20 pt-36"
      style={{
        backgroundImage: `
          linear-gradient(rgba(8, 15, 40, 0.58), rgba(8, 15, 40, 0.72)),
          url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=2000')
        `,
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">

        {/* Hero Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm text-white backdrop-blur-md">
          <Sparkles size={17} className="text-yellow-300" />
          Your AI Travel Companion
        </div>

        {/* Main Heading */}
        <h1 className="mt-8 text-5xl font-extrabold leading-tight text-white md:text-7xl">
          Your Next Adventure
          <span className="block text-yellow-300">
            Starts Here.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-xl">
          Discover extraordinary destinations and create
          personalized travel itineraries with the power of AI.
          Your journey, your way.
        </p>

        {/* Journey Search Form */}
        <div className="mt-12 rounded-3xl border border-white/40 bg-white/95 p-5 text-left shadow-2xl backdrop-blur-xl md:p-8">

          <div className="mb-6 flex items-center gap-2 text-lg font-bold text-slate-900">
            <Plane className="text-purple-600" />
            Plan your next journey
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {/* Destination */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <MapPin size={18} className="text-purple-600" />
                Destination
              </label>

              <input
                type="text"
                placeholder="Where do you want to go?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
            </div>

            {/* Travel Date */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CalendarDays size={18} className="text-purple-600" />
                Travel Date
              </label>

              <input
                type="date"
                min={new Date().toLocaleDateString('en-CA')}
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
            </div>

            {/* Travellers */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Users size={18} className="text-purple-600" />
                Travellers
              </label>

              <select
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              >
                <option value="1">1 Traveller</option>
                <option value="2">2 Travellers</option>
                <option value="3">3 Travellers</option>
                <option value="4">4 Travellers</option>
                <option value="5">5+ Travellers</option>
              </select>
            </div>

          </div>

          {/* Search Button */}
          <button
            type="button"
            onClick={handleExplore}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 py-4 font-bold text-white shadow-lg shadow-purple-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <Search size={18} />
            Explore Destinations
            <ArrowRight size={18} />
          </button>

          <p className="mt-4 text-center text-xs text-slate-500">
            <Sparkles size={13} className="mr-1 inline text-purple-600" />
            Let AI help you create your perfect travel itinerary.
          </p>

        </div>

        {/* Features */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-6 text-sm text-white/90">

          <span className="flex items-center gap-2">
            <Star size={16} className="text-yellow-300" />
            Personalized itineraries
          </span>

          <span className="flex items-center gap-2">
            <Sparkles size={16} className="text-yellow-300" />
            AI-powered planning
          </span>

        </div>

      </div>
    </section>
  )
}

export default Hero
