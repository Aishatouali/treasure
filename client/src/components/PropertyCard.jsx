import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Pencil, Trash2, ArrowRight } from 'lucide-react';

const formatPrice = (price, purpose) => {
  const value = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
  return purpose === 'Rent' ? `${value}/mo` : value;
};

export default function PropertyCard({ property, owned = false, onEdit, onDelete }) {
  const cover = property.images?.[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl2 border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <Link to={`/properties/${property._id}`} className="relative block aspect-[16/11] overflow-hidden">
        {cover ? (
          <img
            src={cover}
            alt={property.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-violet-50 text-violet-300">No image</div>
        )}
        <span className="absolute left-3 top-3 chip bg-white/90 backdrop-blur">
          {property.purpose === 'Rent' ? 'For rent' : 'For sale'}
        </span>
        <span className="absolute right-3 top-3 rounded-pill bg-violet-600 px-3 py-1 text-sm font-bold text-white shadow-violet">
          {formatPrice(property.price, property.purpose)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link to={`/properties/${property._id}`}>
          <h3 className="font-display text-lg font-semibold leading-snug text-violet-900 hover:text-violet-700">
            {property.title}
          </h3>
        </Link>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted">
          <MapPin className="h-4 w-4" /> {property.city}, {property.country}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{property.description}</p>

        <div className="mt-4 flex items-center gap-4 border-t border-line pt-3 text-sm text-slate/70">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-violet-600" /> {property.bedrooms} bd
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-violet-600" /> {property.bathrooms} ba
          </span>
          <span className="ml-auto chip">{property.propertyType}</span>
        </div>

        {owned ? (
          <div className="mt-4 flex gap-2">
            <button onClick={() => onEdit?.(property)} className="btn-ghost flex-1 py-2 text-sm">
              <Pencil className="h-4 w-4" /> Edit
            </button>
            <button
              onClick={() => onDelete?.(property)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-pill border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" /> Delete
            </button>
          </div>
        ) : (
          <Link to={`/properties/${property._id}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900">
            See project <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </article>
  );
}
