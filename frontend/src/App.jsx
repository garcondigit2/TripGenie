
import MyTrips from './pages/Mytrips'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import TripPlanner from './pages/TripPlanner'

function ComingSoon({ title }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <h1 className="text-3xl font-bold text-slate-800">
        {title} - Coming Soon!
      </h1>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f8f7ff]">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<ComingSoon title="Explore" />} />
          <Route path="/plan-trip" element={<TripPlanner />} />
          <Route path="/my-trips" element={<MyTrips />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
