
import {
  Sparkles,
  ArrowRight,
} from 'lucide-react'

import Hero from '../components/Hero'
import Card from '../components/Card'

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
  return (
    <div className="bg-slate-50">

      {/* HERO SECTION */}
      <Hero />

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
            Explore more
            <ArrowRight size={18} />
          </button>

        </div>

        {/* REUSABLE CARD COMPONENT */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {destinations.map((destination) => (
            <Card
              key={destination.name}
              title={destination.name}
              description={destination.country}
              image={destination.image}
              tag={destination.tag}
            />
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
            Start Planning
            <ArrowRight className="ml-2 inline" size={18} />
          </button>

        </div>

      </section>

    </div>
  )
}

export default Home
