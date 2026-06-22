import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, LayoutDashboard, LogOut, UserRound, Plus, Facebook, Twitter, Instagram } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const linkClass = ({ isActive }) =>
  `px-3.5 py-2 rounded-pill text-sm font-semibold transition ${
    isActive ? 'text-white' : 'text-white/70 hover:text-white'
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-violet-grad">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <img src="/mark.svg" alt="" className="h-8 w-8" />
          <span className="font-display text-2xl font-bold tracking-tight text-white">PropSpace</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/properties" className={linkClass}>Properties</NavLink>
          {user && <NavLink to="/dashboard" className={linkClass}>My Listings</NavLink>}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {/* Social icons echo the template navbar */}
          <div className="flex items-center gap-2 border-r border-white/20 pr-3 text-white/70">
            <a href="#" aria-label="Facebook" className="transition hover:text-white"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Twitter" className="transition hover:text-white"><Twitter className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="transition hover:text-white"><Instagram className="h-4 w-4" /></a>
          </div>

          {user ? (
            <>
              <Link to="/properties/new" className="inline-flex items-center gap-2 rounded-pill bg-white px-5 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-50">
                <Plus className="h-4 w-4" /> List
              </Link>
              <div className="group relative">
                <button className="flex items-center gap-2 rounded-pill border border-white/25 bg-white/10 px-3 py-2 text-sm font-semibold text-white">
                  {user.avatar ? (
                    <img src={user.avatar} alt="" className="h-6 w-6 rounded-full object-cover" />
                  ) : (
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-violet-700">
                      {user.username[0]?.toUpperCase()}
                    </span>
                  )}
                  {user.username}
                </button>
                <div className="invisible absolute right-0 mt-2 w-48 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-card transition-all group-hover:visible group-hover:opacity-100">
                  <Link to="/dashboard" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate hover:bg-violet-50">
                    <LayoutDashboard className="h-4 w-4" /> Dashboard
                  </Link>
                  <Link to="/profile" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate hover:bg-violet-50">
                    <UserRound className="h-4 w-4" /> Profile
                  </Link>
                  <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                    <LogOut className="h-4 w-4" /> Log out
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 text-sm font-semibold text-white/80 transition hover:text-white">Sign in</Link>
              <Link to="/register" className="inline-flex items-center gap-2 rounded-pill bg-white px-5 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-50">
                Get started
              </Link>
            </>
          )}
        </div>

        <button className="rounded-xl border border-white/25 p-2 text-white md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/15 bg-violet-800 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <NavLink to="/" className={linkClass} end onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/properties" className={linkClass} onClick={() => setOpen(false)}>Projects</NavLink>
            {user ? (
              <>
                <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>My Listings</NavLink>
                <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>Profile</NavLink>
                <Link to="/properties/new" className="mt-2 inline-flex items-center justify-center gap-2 rounded-pill bg-white px-5 py-2.5 text-sm font-semibold text-violet-700" onClick={() => setOpen(false)}>
                  <Plus className="h-4 w-4" /> List property
                </Link>
                <button onClick={handleLogout} className="mt-1 inline-flex items-center justify-center gap-2 rounded-pill border border-white/25 px-5 py-2.5 text-sm font-semibold text-white">
                  <LogOut className="h-4 w-4" /> Log out
                </button>
              </>
            ) : (
              <div className="mt-2 flex flex-col gap-2">
                <Link to="/login" className="inline-flex items-center justify-center rounded-pill border border-white/25 px-5 py-2.5 text-sm font-semibold text-white" onClick={() => setOpen(false)}>Sign in</Link>
                <Link to="/register" className="inline-flex items-center justify-center rounded-pill bg-white px-5 py-2.5 text-sm font-semibold text-violet-700" onClick={() => setOpen(false)}>Get started</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
