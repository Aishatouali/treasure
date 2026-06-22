import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Building2, Home as HomeIcon } from 'lucide-react';
import api from '../api/client.js';
import { Loading, ErrorState } from '../components/States.jsx';

const SLIDES = [
  { n: '01', label: 'A Life Full of Design Secrets' },
  { n: '02', label: 'A Moment of Best Creation' },
  { n: '03', label: 'Desire Meets a New Design' },
];

export default function Home() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [featured, setFeatured] = useState([]);
  const [status, setStatus] = useState('loading');

  const loadFeatured = () => {
    setStatus('loading');
    api
      .get('/properties', { params: { limit: 6 } })
      .then(({ data }) => {
        setFeatured(data.items);
        setStatus('done');
      })
      .catch(() => setStatus('error'));
  };

  useEffect(loadFeatured, []);

  const latest = featured.slice(0, 3);
  const news = featured.slice(3, 6);

  return (
    <div>
      {/* Split hero */}
      <section>
        <div className="mx-auto grid max-w-7xl items-stretch gap-0 px-5 pt-2 lg:grid-cols-[0.85fr_1fr]">
          {/* Violet panel */}
          <div className="relative z-10 rounded-t-[1.5rem] bg-violet-grad px-8 py-12 sm:px-10 lg:rounded-l-[1.5rem] lg:rounded-tr-none lg:py-16">
            <p className="eyebrow text-violet-200">Home</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Easily find your dream home 
              <br />
              with a life full
            </h1>
            <p className="mt-4 max-w-sm text-white/70">
              PropSpace connects people with modern African homes, and gives owners the tools to list, 
              manage, and share their spaces with ease.
            </p>
            <Link to="/properties" className="mt-7 inline-flex items-center gap-2 font-semibold text-white">
              See Projects
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition group-hover:bg-white/25">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            {/* Numbered slider strip */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
              {SLIDES.map((s, i) => (
                <button
                  key={s.n}
                  onClick={() => setActive(i)}
                  className="text-left"
                >
                  <span className={`text-sm font-bold ${active === i ? 'text-white' : 'text-white/45'}`}>
                    {s.n}.
                  </span>
                  <p className={`mt-1 text-xs leading-tight ${active === i ? 'text-white' : 'text-white/45'}`}>
                    {s.label}
                  </p>
                  <span className={`mt-2 block h-0.5 rounded-full transition-all ${active === i ? 'bg-white' : 'bg-white/20'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Offset architecture photo */}
          <div className="relative -mt-2 overflow-hidden rounded-b-[1.5rem] shadow-soft lg:mt-8 lg:-ml-8 lg:rounded-[1.5rem]">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
              alt="Modern architectural home with panoramic windows at dusk"
              className="h-[320px] w-full object-cover lg:h-[460px]"
            />
          </div>
        </div>
      </section>

      {/* About us + stats */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl2">
            <img
              src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=80"
              alt="Striking modern building façade against a clear sky"
              className="h-[360px] w-full object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">About Us</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-violet-900 sm:text-4xl">
              Creating places that enhance the human experience
            </h2>
            <p className="mt-4 text-muted">
              We are passionate about where people live, work and play. We help people imagine and
              find spaces that make an impact — connecting owners and seekers with the
              extraordinary.
            </p>
            <Link to="/properties" className="mt-5 inline-flex items-center gap-2 font-semibold text-violet-700 hover:text-violet-900">
              Read more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Stats band */}
        <div className="mt-10 rounded-xl2 bg-haze px-6 py-7">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-violet-100 text-violet-700">
                <HomeIcon className="h-6 w-6" />
              </span>
              <p className="font-display font-semibold text-violet-900">
                Listings across
                <br />
                African cities
              </p>
            </div>
            <div className="flex flex-1 items-center justify-around gap-6">
              {[
                ['500', 'Projects'],
                ['180', 'Clients'],
                ['30', 'Awards'],
              ].map(([num, label]) => (
                <div key={label} className="text-center">
                  <p className="font-display text-3xl font-bold text-violet-900">{num}</p>
                  <p className="text-sm text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest projects — text overlaid on photos */}
      <section className="mx-auto max-w-7xl px-5 pb-4">
        <div className="mb-7 flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold tracking-tight text-violet-900">Latest projects</h2>
          <Link to="/properties" className="hidden items-center gap-1 font-semibold text-violet-700 hover:text-violet-900 sm:flex">
            Read more <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {status === 'loading' && <Loading label="Loading projects…" />}
        {status === 'error' && <ErrorState onRetry={loadFeatured} />}
        {status === 'done' && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((p) => (
              <Link
                key={p._id}
                to={`/properties/${p._id}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl2 shadow-card"
              >
                <img
                  src={p.images?.[0]}
                  alt={p.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-950/85 via-violet-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-0.5 text-sm text-white/75">{p.city}, {p.country}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    See project <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Violet promo banner */}
      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="relative overflow-hidden rounded-xl2 bg-violet-grad px-8 py-10 sm:px-12">
          <div className="relative z-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <img src="/mark.svg" alt="" className="h-10 w-10" />
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                <span className="text-violet-200">A life full</span> of design secrets
              </p>
            </div>
            <Link to="/register" className="inline-flex items-center gap-2 rounded-pill bg-white px-6 py-3 font-semibold text-violet-700 transition hover:bg-violet-50">
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest news */}
      {status === 'done' && news.length > 0 && (
        <section className="bg-haze py-16">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mb-7 flex items-end justify-between">
              <h2 className="font-display text-3xl font-bold tracking-tight text-violet-900">Latest listings</h2>
              <Link to="/properties" className="hidden items-center gap-1 font-semibold text-violet-700 hover:text-violet-900 sm:flex">
                Read more <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {news.map((p) => (
                <Link key={p._id} to={`/properties/${p._id}`} className="panel group overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.images?.[0]} alt={p.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <span className="chip">{p.propertyType}</span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-violet-900 group-hover:text-violet-700">{p.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-muted">{p.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700">
                      Read more <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
