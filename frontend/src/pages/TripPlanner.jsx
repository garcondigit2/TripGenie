
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import {
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Sparkles,
  LogIn,
  CheckCircle,
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'

function TripPlanner() {
  const { token, isAuthenticated } = useAuth()
  const location = useLocation()

  // Receive information from Home page
  const tripDetails = location.state?.tripDetails || location.state || {}

  // Form states
  const [startingCity, setStartingCity] = useState('')

  const [destination, setDestination] = useState(
    tripDetails.destination || ''
  )

  const [travelDate, setTravelDate] = useState(
    tripDetails.travelDate || ''
  )

  const [returnDate, setReturnDate] = useState('')

  const [travellers, setTravellers] = useState(
    tripDetails.travellers || '1'
  )

  const [budget, setBudget] = useState('')
  const [interests, setInterests] = useState([])

  // Submission states
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [tripPreview, setTripPreview] = useState(null)

  const interestOptions = [
    'Mountains',
    'Trekking',
    'Beaches',
    'Adventure',
    'Sightseeing',
    'Relaxation',
  ]

  // Select or deselect interests
  const toggleInterest = (interest) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    )
  }

  // Prepare trip data
  const getTripData = () => ({
    starting_city: startingCity.trim(),
    destination: destination.trim(),
    travel_date: travelDate,
    return_date: returnDate,
    travellers: Number(travellers),
    budget: Number(budget),
    interests,
  })

  // Save trip for logged-in users
  const createTrip = async (tripData) => {
    setIsSubmitting(true)
    setMessage('')
    setError('')
    setTripPreview(null)

    try {
      const response = await fetch('http://127.0.0.1:8000/trips', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(tripData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : JSON.stringify(data.detail || data)
        )
      }

      setMessage(
        `Your trip to ${data.destination} has been saved successfully!`
      )

      setTripPreview(data)

    } catch (err) {
      console.error('Error saving trip:', err)

      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to the backend. Please check that FastAPI is running.'
          : err.message
      )

    } finally {
      setIsSubmitting(false)
    }
  }

  // Validate form and handle guest or registered user
  const handleGenerateTrip = async () => {
    setMessage('')
    setError('')
    setTripPreview(null)

    if (!startingCity.trim() || !destination.trim()) {
      setError('Please enter your starting city and destination.')
      return
    }

    if (!travelDate || !returnDate) {
      setError('Please select your departure and return dates.')
      return
    }

    if (returnDate < travelDate) {
      setError('Return date cannot be before departure date.')
      return
    }

    if (!budget || Number(budget) <= 0) {
      setError('Please enter a valid budget.')
      return
    }

    if (Number(travellers) <= 0) {
      setError('Please select a valid number of travellers.')
      return
    }

    const tripData = getTripData()

    // Guest: show local preview without database saving
    if (!isAuthenticated) {
      setTripPreview(tripData)

      setMessage(
        'Your trip details are ready! You can preview your plan below.'
      )

      return
    }

    // Registered user: save trip to account
    await createTrip(tripData)
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-4xl">

        {/* Page Heading */}
        <div className="mb-10 text-center">

          <Sparkles
            className="mx-auto mb-4 text-purple-600"
            size={35}
          />

          <h1 className="text-4xl font-bold text-slate-900">
            Plan Your Dream Trip
          </h1>

          <p className="mt-3 text-slate-500">
            Tell us your travel preferences and let TripGenie help you plan.
          </p>

          {!isAuthenticated && (
            <p className="mt-3 text-sm text-purple-600">
              <Sparkles size={15} className="mr-1 inline" />
              Planning as a guest? No login required!
            </p>
          )}

        </div>

        {/* Trip Details Form */}
        <div className="rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/60">

          <h2 className="mb-6 text-xl font-bold text-slate-900">
            Tell us about your journey
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            {/* Starting City */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <MapPin size={18} className="text-purple-600" />
                Starting City
              </label>

              <input
                type="text"
                placeholder="Enter your starting city"
                value={startingCity}
                onChange={(e) => setStartingCity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
            </div>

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
                className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
            </div>

            {/* Departure Date */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CalendarDays size={18} className="text-purple-600" />
                Departure Date
              </label>

              <input
                type="date"
                min={new Date().toLocaleDateString('en-CA')}
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
            </div>

            {/* Return Date */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CalendarDays size={18} className="text-purple-600" />
                Return Date
              </label>

              <input
                type="date"
                min={travelDate || new Date().toLocaleDateString('en-CA')}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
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
                className="w-full rounded-xl border border-slate-200 bg-white p-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              >
                <option value="1">1 Traveller</option>
                <option value="2">2 Travellers</option>
                <option value="3">3 Travellers</option>
                <option value="4">4 Travellers</option>
                <option value="5">5+ Travellers</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Wallet size={18} className="text-purple-600" />
                Total Budget
              </label>

              <input
                type="number"
                min="1"
                placeholder="Enter your budget in ₹"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
            </div>

          </div>

          {/* Travel Interests */}
          <div className="mt-8 border-t border-slate-100 pt-8">

            <h2 className="mb-2 text-xl font-bold text-slate-900">
              What interests you?
            </h2>

            <p className="mb-5 text-sm text-slate-500">
              Select the activities you would love to experience.
            </p>

            <div className="flex flex-wrap gap-3">

              {interestOptions.map((interest) => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  aria-pressed={interests.includes(interest)}
                  className={`rounded-full border px-5 py-3 text-sm font-medium transition ${
                    interests.includes(interest)
                      ? 'border-purple-600 bg-purple-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-purple-400'
                  }`}
                >
                  {interest}
                </button>
              ))}

            </div>
          </div>

          {/* Success Message */}
          {message && (
            <div className="mt-6 rounded-xl bg-green-50 p-4 text-green-700">
              {message}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
              {error}
            </div>
          )}

          {/* Generate Trip Button */}
          <div className="mt-10">

            <button
              type="button"
              onClick={handleGenerateTrip}
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-6 py-4 font-semibold text-white shadow-lg shadow-purple-200 transition hover:scale-[1.02] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Sparkles size={20} />

              {isSubmitting
                ? 'Saving Your Trip...'
                : isAuthenticated
                  ? 'Generate My Trip'
                  : 'Preview My Trip'}

            </button>

          </div>

        </div>

        {/* Trip Preview */}
        {tripPreview && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-xl">

            <div className="bg-gradient-to-r from-purple-700 to-fuchsia-600 p-6 text-white">

              <div className="flex items-center gap-2">
                <CheckCircle size={22} />

                <h2 className="text-xl font-bold">
                  {isAuthenticated
                    ? 'Trip Saved Successfully!'
                    : 'Your Trip Preview'}
                </h2>
              </div>

              <p className="mt-2 text-sm text-purple-100">
                {isAuthenticated
                  ? 'Your trip is now saved to your TripGenie account.'
                  : 'Here are the travel details you selected.'}
              </p>

            </div>

            <div className="grid gap-5 p-6 sm:grid-cols-2">

              <div>
                <p className="text-sm text-slate-500">Starting City</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {tripPreview.starting_city}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Destination</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {tripPreview.destination}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Departure Date</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {tripPreview.travel_date}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Return Date</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {tripPreview.return_date}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Travellers</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {tripPreview.travellers}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Total Budget</p>
                <p className="mt-1 font-semibold text-slate-900">
                  ₹{Number(tripPreview.budget).toLocaleString('en-IN')}
                </p>
              </div>

            </div>

            {tripPreview.interests?.length > 0 && (
              <div className="px-6 pb-6">

                <p className="mb-3 text-sm text-slate-500">
                  Your Interests
                </p>

                <div className="flex flex-wrap gap-2">

                  {tripPreview.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700"
                    >
                      {interest}
                    </span>
                  ))}

                </div>
              </div>
            )}

            {/* Guest Account Options */}
            {!isAuthenticated && (
              <div className="border-t border-purple-100 bg-purple-50 p-6">

                <h3 className="font-bold text-slate-900">
                  Want to save this trip?
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  Create a free account or log in to save your trip
                  and access it later from My Trips.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">

                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
                  >
                    <Sparkles size={18} />
                    Create Account
                  </Link>

                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-5 py-3 font-semibold text-purple-700 transition hover:bg-purple-100"
                  >
                    <LogIn size={18} />
                    Login
                  </Link>

                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  )
}

export default TripPlanner
