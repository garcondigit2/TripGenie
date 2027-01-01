
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  MapPin,
  Sparkles,
  ArrowRight,
  Compass,
  X,
} from 'lucide-react'

import destinations from '../data/destinations'

function Explore() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    'Nature',
    'Monuments',
    'Trekking',
    'Adventure',
    'Beaches',
    'Culture',
  ]

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const query = searchQuery.trim().toLowerCase()

      const matchesSearch =
        destination.name.toLowerCase().includes(query) ||
        destination.location.toLowerCase().includes(query) ||
        destination.category.toLowerCase().includes(query)

      const matchesCategory =
        selectedCategory === 'All' ||
        destination.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  function clearFilters() {
    setSearchQuery('')
    setSelectedCategory('All')
  }

  return (
    <main className="min-h-screen bg-[#f8f7ff] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <section className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            <Sparkles size={16} />
            Discover New Places
          </div>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-5xl">
            Explore the World
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Discover breathtaking destinations, beautiful landscapes,
            historical monuments and unforgettable adventures.
            Find a place that inspires your next journey.
          </p>
        </section>

        {/* Search */}
        <section className="mx-auto mb-8 max-w-3xl">
          <div className="flex items-center gap-3 rounded-2xl border border-purple-100 bg-white px-4 py-4 shadow-sm focus-within:ring-2 focus-within:ring-purple-300">
            <Search size={21} className="shrink-0 text-purple-500" />

            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search places, destinations or locations..."
              className="w-full bg-transparent text-sm text-slate-800 outline-none sm:text-base"
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-purple-600"
                aria-label="Clear search"
              >
                <X size={19} />
              </button>
            )}
          </div>
        </section>

        {/* Category filters */}
        <section className="mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'border border-purple-100 bg-white text-slate-600 hover:border-purple-300 hover:text-purple-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Result heading */}
        <section className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Discover Destinations
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredDestinations.length} destinations found
            </p>
          </div>

          {(searchQuery || selectedCategory !== 'All') && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-800"
            >
              <X size={16} />
              Clear filters
            </button>
          )}
        </section>

        {/* Destination cards */}
        {filteredDestinations.length > 0 ? (
          <section className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredDestinations.map((destination) => (
              <article
                key={destination.id}
                className="group overflow-hidden rounded-2xl border border-purple-50 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-purple-700 shadow-sm">
                    {destination.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-slate-900">
                    {destination.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} className="shrink-0 text-purple-500" />
                    {destination.location}
                  </p>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                    {destination.description}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      to={`/destination/${destination.id}`}
                      className="flex items-center justify-between rounded-xl bg-purple-50 px-4 py-3 font-semibold text-purple-700 transition hover:bg-purple-600 hover:text-white"
                    >
                      View Details
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

          </section>
        ) : (
          <section className="rounded-2xl border border-purple-100 bg-white px-6 py-16 text-center shadow-sm">
            <Compass size={45} className="mx-auto text-purple-400" />

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              No destinations found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search or choose a different category.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
            >
              Show All Destinations
            </button>
          </section>
        )}

        {/* Future live discovery section */}
        <section className="mt-16 rounded-3xl bg-gradient-to-r from-purple-700 to-indigo-700 px-6 py-10 text-center text-white sm:px-12">
          <Sparkles size={32} className="mx-auto mb-4" />

          <h2 className="text-2xl font-bold sm:text-3xl">
            Looking for Something More?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-purple-100 sm:text-base">
            We're preparing AI-powered place discovery to help you
            find even more amazing places beyond our curated collection.
          </p>

          <p className="mt-4 text-xs font-medium text-purple-200">
            AI-powered live discovery — coming next.
          </p>
        </section>

      </div>
    </main>
  )
}

export default Explore
