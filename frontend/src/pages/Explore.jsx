
import { MapPin, Compass, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function Explore() {
  const navigate = useNavigate()

  const destinations = [
    {
      name: 'Manali',
      location: 'Himachal Pradesh, India',
      description: 'Mountains, snow and adventure.',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
    },
    {
      name: 'Rishikesh',
      location: 'Uttarakhand, India',
      description: 'River rafting, yoga and relaxation.',
      image: 'https://images.unsplash.com/photo-1793765321137-975858f3daed?auto=format&fit=crop&w=800&q=80',

    },
    {
      name: 'Ladakh',
      location: 'India',
      description: 'Beautiful valleys and mountain roads.',
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
    },
  ]

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            <Sparkles size={16} />
            Discover New Places
          </div>

          <h1 className="text-4xl font-bold text-slate-900">
            Explore Destinations
          </h1>

          <p className="mt-3 text-slate-600">
            Find your next adventure and start planning your journey.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <div
              key={destination.name}
              className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <div className="mb-3 flex items-center gap-2 text-sm text-purple-600">
                  <MapPin size={16} />
                  {destination.location}
                </div>

                <h2 className="text-2xl font-bold text-slate-900">
                  {destination.name}
                </h2>

                <p className="mt-2 text-slate-600">
                  {destination.description}
                </p>

                <button
                  onClick={() => navigate('/plan-trip')}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 py-3 font-semibold text-white transition hover:opacity-90"
                >
                  <Compass size={18} />
                  Plan a Trip
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Explore
