
import { MapPin } from 'lucide-react'

function Card({ title, description, image, tag }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        {tag && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-purple-700 backdrop-blur">
            {tag}
          </span>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={15} />
          {description}
        </p>
      </div>

    </article>
  )
}

export default Card
