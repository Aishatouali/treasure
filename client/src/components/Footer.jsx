import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 bg-haze">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src="/mark.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-xl font-bold tracking-tight text-violet-900">PropSpace</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted">
            We are passionate about the places people live, work and play. List your property and
            reach people looking for their next home.
          </p>
          <div className="mt-4 flex items-center gap-3 text-muted">
            <a href="#" aria-label="Facebook" className="transition hover:text-violet-600"><Facebook className="h-5 w-5" /></a>
            <a href="#" aria-label="Twitter" className="transition hover:text-violet-600"><Twitter className="h-5 w-5" /></a>
            <a href="#" aria-label="Instagram" className="transition hover:text-violet-600"><Instagram className="h-5 w-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-violet-900">Links</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link to="/" className="hover:text-violet-600">Home</Link></li>
            <li><Link to="/properties" className="hover:text-violet-600">Projects</Link></li>
            <li><Link to="/register" className="hover:text-violet-600">Create account</Link></li>
            <li><Link to="/login" className="hover:text-violet-600">Sign in</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-violet-900">Services</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>Listings</li>
            <li>Property management</li>
            <li>Dashboard</li>
            <li>Account settings</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-violet-900">Contact us</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>info@propspace.app</li>
            <li>+237 600 000 000</li>
            <li>Yaoundé, Cameroon</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-sm text-muted/80">
        © {new Date().getFullYear()} PropSpace. All rights reserved.
      </div>
    </footer>
  );
}
