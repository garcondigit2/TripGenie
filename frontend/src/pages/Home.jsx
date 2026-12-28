
import { useState } from 'react'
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


const destinations = [
  {
    name: 'Manali',
    country: 'Himachal Pradesh, India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900',
    tag: 'Mountain Escape',
  },
  {
    name: 'Kedarnath',
    country: 'Uttarakhand, India',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900',
    tag: 'Spiritual Trek',
  },
  {
    name: 'Valley of Flowers',
    country: 'Uttarakhand, India',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900',
    tag: 'Nature Trek',
  },
  {
    name: 'Spiti Valley',
    country: 'Himachal Pradesh, India',
    image: 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=900',
    tag: 'Mountain Adventure',
  },
  {
    name: 'Ladakh',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900',
    tag: 'Adventure Escape',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900',
    tag: 'Tropical Paradise',
  },
  {
    name: 'Swiss Alps',
    country: 'Switzerland',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900',
    tag: 'Mountain Trek',
  },
  {
    name: 'Everest Region',
    country: 'Nepal',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900',
    tag: 'High Altitude Trek',
  },
  {
    name: 'Rishikesh',
    country: 'Uttarakhand, India',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900',
    tag: 'Adventure & Rafting',
  },
]


function Home() {
const [destination, setDestination] = useState('')
const [travelDate, setTravelDate] = useState('')
const [travellers, setTravellers] = useState('1')
    
  return (
    <div className="bg-slate-50">

      {/* HERO SECTION */}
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

          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm text-white backdrop-blur-md">
            <Sparkles size={17} className="text-yellow-300" />
            Your AI Travel Companion
          </div>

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

              {/* Travel date */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <CalendarDays size={18} className="text-purple-600" />
                  Travel Date
                </label>
                <input
                  type="date"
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
                className="w-full rounded-xl border border-slate-200                 bg-white p-4 text-sm text-slate-800 outline-none                 transition focus:border-purple-500 focus:ring-2                 focus:ring-purple-100"
                >
                <option value="1">1 Traveller</option>
                <option value="2">2 Travellers</option>
                <option value="3">3 Travellers</option>
                <option value="4">4 Travellers</option>
                <option value="5+">5+ Travellers</option>
                </select>
              </div>

            </div>

            <button
              type="button"
            onClick={() => {
  if (!destination.trim()) {
    alert('Please enter your destination!')
    return
  }

  if (!travelDate) {
    alert('Please select your travel date!')
    return
  }

  if (new Date(travelDate) < new Date(new Date().toDateString())) {
    alert('Please select a future date!')
    return
  }

  console.log({
    destination,
    travelDate,
    travellers,
  })

  alert('Your trip search is ready!')
}}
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

      {/* POPULAR DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-semibold uppercase tracking-widest text-purple-600">
              Get inspired
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Popular Destinations
            </h2>
            <p className="mt-3 text-slate-500">
              Find your next favourite place to explore.
            </p>
          </div>

          <button className="flex items-center gap-2 font-semibold text-purple-600 transition hover:gap-3">
            Explore more <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <article
              key={destination.name}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-purple-700 backdrop-blur">
                  {destination.tag}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-slate-900">
                  {destination.name}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={15} />
                  {destination.country}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* AI PROMOTION */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-gradient-to-r from-indigo-950 via-purple-900 to-purple-700 p-10 text-center text-white md:flex-row md:p-14 md:text-left">

          <div>
            <span className="flex items-center justify-center gap-2 font-semibold text-purple-200 md:justify-start">
              <Sparkles size={18} />
              Meet your travel assistant
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Your trip. Your budget. Your adventure.
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-purple-100">
              Tell TripGenie what you love, and let AI help
              you plan a journey made just for you.
            </p>
          </div>

          <button className="shrink-0 rounded-xl bg-white px-7 py-4 font-bold text-purple-800 transition hover:scale-105 hover:bg-purple-50">
            Start Planning <ArrowRight className="ml-2 inline" size={18} />
          </button>

        </div>
      </section>

    </div>
  )
}

export default Home
