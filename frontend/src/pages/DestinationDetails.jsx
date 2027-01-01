
import { useParams, Link, useNavigate } from 'react-router-dom'
import { MapPin, CalendarDays, ArrowLeft, Sparkles, Compass } from 'lucide-react'
import destinations from '../data/destinations'

function DestinationDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const destination = destinations.find(
    (place) => place.id === id
  )

  if (!destination) {
    return (
      <main className="min-h-screen bg-[#f8f7ff] px-4 py-20 text-center">
        <Compass size={48} className="mx-auto text-purple-500" />
        <h1 className="mt-5 text-3xl font-bold text-slate-900">
          Destination not found
        </h1>
        <p className="mt-3 text-slate-600">
          We couldn't find this destination.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-block rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white"
        >
          Back to Explore
        </Link>
      </main>
    )
  }

  function planTrip() {
    navigate('/plan-trip', {
      state: {
        destination: destination.name,
      },
    })
  }

  return (
    <main className="min-h-screen bg-[#f8f7ff] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">

        <Link
          to="/explore"
          className="mb-7 inline-flex items-center gap-2 font-semibold text-purple-700"
        >
          <ArrowLeft size={18} />
          Back to Explore
        </Link>

        <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
          <img
            src={destination.image}
            alt={destination.name}
            className="h-64 w-full object-cover sm:h-96"
          />

          <div className="p-6 sm:p-10">
            <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
              {destination.category}
            </span>

            <h1 className="mt-5 text-3xl font-bold text-slate-900 sm:text-5xl">
              {destination.name}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-slate-500">
              <MapPin size={19} className="text-purple-600" />
              {destination.location}
            </p>

            <p className="mt-6 max-w-3xl leading-8 text-slate-600">
              {destination.description}
            </p>

            <div className="mt-8 rounded-2xl bg-purple-50 p-5">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <CalendarDays className="text-purple-600" />
                Best Time to Visit
              </h2>
              <p className="mt-2 text-slate-600">
                {destination.bestTime}
              </p>
            </div>

            <div className="mt-9 grid gap-8 md:grid-cols-2">
              <section>
                <h2 className="text-xl font-bold text-slate-900">
                  Top Highlights
                </h2>
                <ul className="mt-4 space-y-3">
                  {destination.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl bg-slate-50 p-3 text-slate-700"
                    >
                      📍 {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-slate-900">
                  Things to Do
                </h2>
                <ul className="mt-4 space-y-3">
                  {destination.activities.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl bg-slate-50 p-3 text-slate-700"
                    >
                      ✨ {item}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="mt-10 rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-700 p-6 text-white sm:p-8">
              <Sparkles size={28} />
              <h2 className="mt-3 text-2xl font-bold">
                Ready to Explore {destination.name}?
              </h2>
              <p className="mt-2 text-purple-100">
                Let TripGenie help you plan your next adventure.
              </p>

              <button
                onClick={planTrip}
                className="mt-6 rounded-xl bg-white px-6 py-3 font-bold text-purple-700 transition hover:bg-purple-50"
              >
                Plan This Trip
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default DestinationDetails
