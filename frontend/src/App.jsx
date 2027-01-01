
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import Home from './pages/Home'
import Explore from './pages/Explore'
import DestinationDetails from './pages/DestinationDetails'
import TripPlanner from './pages/TripPlanner'
import MyTrips from './pages/Mytrips'
import Login from './pages/Login'
import Register from './pages/Register'

// Authentication
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#f8f7ff]">

          {/* Global Navigation */}
          <Navbar />

          {/* Application Routes */}
          <Routes>

            {/* Home */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* Explore Destinations */}
            <Route
              path="/explore"
              element={<Explore />}
            />

            {/* Individual Destination Details */}
            <Route
              path="/destination/:id"
              element={<DestinationDetails />}
            />

            {/* AI Trip Planner */}
            <Route
              path="/plan-trip"
              element={<TripPlanner />}
            />

            {/* Protected My Trips Page */}
            <Route
              path="/my-trips"
              element={
                <ProtectedRoute>
                  <MyTrips />
                </ProtectedRoute>
              }
            />

            {/* Authentication Pages */}
            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            {/* Invalid Routes */}
            <Route
              path="*"
              element={
                <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
                  <h1 className="text-4xl font-bold text-purple-700">
                    404
                  </h1>

                  <h2 className="mt-3 text-xl font-semibold text-slate-800">
                    Page Not Found
                  </h2>

                  <p className="mt-2 text-slate-500">
                    Sorry, the page you are looking for does not exist.
                  </p>

                  <a
                    href="/"
                    className="mt-6 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
                  >
                    Back to Home
                  </a>
                </main>
              }
            />

          </Routes>

          {/* Global Footer */}
          <Footer />

        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
