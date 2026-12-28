
import { useState, useEffect } from 'react'
import {
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Trash2,
  Plane,
  Compass,
  Plus,
  ArrowUpRight,
  Sparkles,
  Pencil,
  Save,
  X,
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'

const API_URL = 'http://127.0.0.1:8000'

const interestOptions = [
  'Mountains',
  'Trekking',
  'Beaches',
  'Adventure',
  'Sightseeing',
  'Relaxation',
]

function MyTrips() {
  const { token, user } = useAuth()

  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  const [editingTrip, setEditingTrip] = useState(null)
  const [isUpdating, setIsUpdating] = useState(false)

  // Fetch trips belonging to the logged-in user
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${API_URL}/trips`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.detail || 'Unable to fetch trips')
        }

        setTrips(data)
      } catch (err) {
        console.error('Fetch trips error:', err)
        setError(err.message || 'Could not load your trips.')
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchTrips()
    }
  }, [token])

  // Dashboard statistics
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const totalTrips = trips.length

  const upcomingTrips = trips.filter((trip) => {
    const departure = new Date(`${trip.travel_date}T00:00:00`)
    return departure >= today
  }).length

  const totalTravellers = trips.reduce(
    (total, trip) => total + Number(trip.travellers),
    0
  )

  const totalBudget = trips.reduce(
    (total, trip) => total + Number(trip.budget),
    0
  )

  // Open edit form
  const startEditing = (trip) => {
    setError('')
    setMessage('')

    setEditingTrip({
      ...trip,
      travellers: String(trip.travellers),
      budget: String(trip.budget),
      interests: trip.interests || [],
    })
  }

  // Handle edit form changes
  const handleEditChange = (event) => {
    const { name, value } = event.target

    setEditingTrip((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  // Toggle travel interests
  const toggleInterest = (interest) => {
    setEditingTrip((previous) => ({
      ...previous,
      interests: previous.interests.includes(interest)
        ? previous.interests.filter((item) => item !== interest)
        : [...previous.interests, interest],
    }))
  }

  // Update trip
  const handleUpdateTrip = async (event) => {
    event.preventDefault()

    if (!editingTrip) return

    if (
      !editingTrip.starting_city.trim() ||
      !editingTrip.destination.trim() ||
      !editingTrip.travel_date ||
      !editingTrip.return_date ||
      !editingTrip.travellers ||
      !editingTrip.budget
    ) {
      setError('Please fill in all required fields.')
      return
    }

    if (editingTrip.return_date < editingTrip.travel_date) {
      setError('Return date cannot be before departure date.')
      return
    }

    if (
      Number(editingTrip.travellers) <= 0 ||
      Number(editingTrip.budget) <= 0
    ) {
      setError('Travellers and budget must be greater than zero.')
      return
    }

    const updatedData = {
      starting_city: editingTrip.starting_city.trim(),
      destination: editingTrip.destination.trim(),
      travel_date: editingTrip.travel_date,
      return_date: editingTrip.return_date,
      travellers: Number(editingTrip.travellers),
      budget: Number(editingTrip.budget),
      interests: editingTrip.interests,
    }

    setIsUpdating(true)
    setError('')
    setMessage('')

    try {
      const response = await fetch(
        `${API_URL}/trips/${editingTrip.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedData),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to update trip')
      }

      setTrips((previousTrips) =>
        previousTrips.map((trip) =>
          trip.id === editingTrip.id ? data : trip
        )
      )

      setEditingTrip(null)
      setMessage('Your trip has been updated successfully!')
    } catch (err) {
      console.error('Update error:', err)
      setError(err.message || 'Could not update your trip.')
    } finally {
      setIsUpdating(false)
    }
  }

  // Delete trip
  const deleteTrip = async (tripId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this trip?'
    )

    if (!confirmDelete) return

    setDeletingId(tripId)
    setError('')
    setMessage('')

    try {
      const response = await fetch(
        `${API_URL}/trips/${tripId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to delete trip')
      }

      setTrips((previousTrips) =>
        previousTrips.filter((trip) => trip.id !== tripId)
      )

      if (editingTrip?.id === tripId) {
        setEditingTrip(null)
      }

      setMessage('Trip deleted successfully!')
    } catch (err) {
      console.error('Delete error:', err)
      setError(err.message || 'Could not delete this trip.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Welcome Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 via-purple-700 to-fuchsia-600 p-8 text-white shadow-xl md:p-12">

          <div className="relative z-10 max-w-2xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
              <Sparkles size={16} />
              Your personal travel dashboard
            </div>

            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Welcome back, {user?.name || 'Traveler'}!
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-purple-100 md:text-lg">
              Your next adventure is just around the corner.
              Explore your saved trips and start planning
              unforgettable journeys.
            </p>

            <button
              type="button"
              onClick={() => window.location.href = '/plan-trip'}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 shadow-lg transition hover:-translate-y-1 hover:bg-purple-50"
            >
              <Plus size={19} />
              Plan a New Trip
              <ArrowUpRight size={18} />
            </button>

          </div>

          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />

          <div className="pointer-events-none absolute -bottom-28 right-20 h-72 w-72 rounded-full bg-fuchsia-300/20 blur-3xl" />

          <Plane
            size={150}
            className="pointer-events-none absolute bottom-8 right-10 hidden rotate-[-15deg] text-white/20 md:block"
          />

        </div>

        {/* Dashboard Statistics */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Trips
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {totalTrips}
                </h2>
              </div>
              <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                <Compass size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Upcoming Trips
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {upcomingTrips}
                </h2>
              </div>
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <Plane size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Travellers
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {totalTravellers}
                </h2>
              </div>
              <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                <Users size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Budget
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  ₹{totalBudget.toLocaleString('en-IN')}
                </h2>
              </div>
              <div className="rounded-xl bg-orange-100 p-3 text-orange-700">
                <Wallet size={25} />
              </div>
            </div>
          </div>

        </div>

        {/* Feedback Messages */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-100 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {message && (
          <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-emerald-700">
            {message}
          </div>
        )}

        {/* Trips Heading */}
        <div className="mb-6 mt-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              My Saved Trips
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              All your adventures in one place.
            </p>
          </div>

          <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            {totalTrips} {totalTrips === 1 ? 'Trip' : 'Trips'}
          </span>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <p className="font-medium text-purple-600">
              Loading your adventures...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && trips.length === 0 && (
          <div className="rounded-3xl border border-dashed border-purple-200 bg-white p-10 text-center shadow-sm">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
              <Plane size={30} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              No trips planned yet!
            </h3>

            <p className="mt-2 text-slate-500">
              Start planning your first adventure with TripGenie.
            </p>

            <button
              type="button"
              onClick={() => window.location.href = '/plan-trip'}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
            >
              <Plus size={18} />
              Create Your First Trip
            </button>

          </div>
        )}

        {/* Trip Cards */}
        {!loading && trips.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">

            {trips.map((trip) => (
              <div
                key={trip.id}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Trip Heading and Actions */}
                <div className="flex items-center justify-between gap-3">

                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-purple-600">
                      Your Destination
                    </p>

                    <h3 className="text-2xl font-bold text-slate-900">
                      {trip.destination}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">

                    <button
                      type="button"
                      onClick={() => startEditing(trip)}
                      disabled={isUpdating}
                      className="rounded-xl bg-purple-50 p-3 text-purple-600 transition hover:bg-purple-100 disabled:opacity-50"
                      aria-label={`Edit trip to ${trip.destination}`}
                      title="Edit Trip"
                    >
                      <Pencil size={19} />
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteTrip(trip.id)}
                      disabled={deletingId === trip.id || isUpdating}
                      className="rounded-xl bg-red-50 p-3 text-red-500 transition hover:bg-red-100 disabled:opacity-50"
                      aria-label={`Delete trip to ${trip.destination}`}
                      title="Delete Trip"
                    >
                      <Trash2 size={19} />
                    </button>

                  </div>
                </div>

                {/* Edit Form */}
                {editingTrip?.id === trip.id ? (

                  <form
                    onSubmit={handleUpdateTrip}
                    className="mt-6 space-y-4 border-t border-purple-100 pt-5"
                  >

                    <h4 className="text-lg font-bold text-slate-900">
                      Edit Your Trip
                    </h4>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Starting City
                      </label>
                      <input
                        type="text"
                        name="starting_city"
                        value={editingTrip.starting_city}
                        onChange={handleEditChange}
                        required
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Destination
                      </label>
                      <input
                        type="text"
                        name="destination"
                        value={editingTrip.destination}
                        onChange={handleEditChange}
                        required
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">

                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                          Departure Date
                        </label>
                        <input
                          type="date"
                          name="travel_date"
                          value={editingTrip.travel_date}
                          onChange={handleEditChange}
                          required
                          className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-purple-500"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                          Return Date
                        </label>
                        <input
                          type="date"
                          name="return_date"
                          value={editingTrip.return_date}
                          min={editingTrip.travel_date}
                          onChange={handleEditChange}
                          required
                          className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-purple-500"
                        />
                      </div>

                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">

                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                          Travellers
                        </label>
                        <input
                          type="number"
                          name="travellers"
                          min="1"
                          value={editingTrip.travellers}
                          onChange={handleEditChange}
                          required
                          className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-purple-500"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                          Total Budget (₹)
                        </label>
                        <input
                          type="number"
                          name="budget"
                          min="1"
                          step="0.01"
                          value={editingTrip.budget}
                          onChange={handleEditChange}
                          required
                          className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-purple-500"
                        />
                      </div>

                    </div>

                    {/* Interests */}
                    <div>
                      <label className="mb-3 block text-sm font-medium text-slate-700">
                        Travel Interests
                      </label>

                      <div className="flex flex-wrap gap-2">
                        {interestOptions.map((interest) => (
                          <button
                            key={interest}
                            type="button"
                            onClick={() => toggleInterest(interest)}
                            className={`rounded-full border px-3 py-2 text-sm font-medium transition ${
                              editingTrip.interests.includes(interest)
                                ? 'border-purple-600 bg-purple-600 text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-purple-400'
                            }`}
                          >
                            {interest}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Form Buttons */}
                    <div className="flex flex-wrap gap-3 pt-3">

                      <button
                        type="submit"
                        disabled={isUpdating}
                        className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Save size={18} />
                        {isUpdating ? 'Saving...' : 'Save Changes'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingTrip(null)
                          setError('')
                        }}
                        disabled={isUpdating}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-200"
                      >
                        <X size={18} />
                        Cancel
                      </button>

                    </div>

                  </form>

                ) : (

                  /* Normal Trip Details */
                  <>
                    <p className="mt-3 flex items-center gap-2 text-slate-500">
                      <MapPin size={18} className="text-purple-600" />
                      From {trip.starting_city}
                    </p>

                    <div className="mt-5 space-y-3 text-sm text-slate-600">

                      <p className="flex items-center gap-2">
                        <CalendarDays size={18} className="text-purple-600" />
                        {trip.travel_date} to {trip.return_date}
                      </p>

                      <p className="flex items-center gap-2">
                        <Users size={18} className="text-purple-600" />
                        {trip.travellers} Travellers
                      </p>

                      <p className="flex items-center gap-2">
                        <Wallet size={18} className="text-purple-600" />
                        Budget: ₹{Number(trip.budget).toLocaleString('en-IN')}
                      </p>

                    </div>

                    {trip.interests?.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {trip.interests.map((interest) => (
                          <span
                            key={interest}
                            className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    )}

                  </>
                )}

                {deletingId === trip.id && (
                  <p className="mt-3 text-sm text-red-500">
                    Deleting trip...
                  </p>
                )}

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  )
}

export default MyTrips
