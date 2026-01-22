import { Link, useLocation } from 'react-router-dom';
import { Heart, Plus, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const location = useLocation();
  const [hasMyDates, setHasMyDates] = useState(false);

  // Check if user has any dates saved in localStorage
  useEffect(() => {
    const myDates = JSON.parse(localStorage.getItem('myDates') || '[]');
    setHasMyDates(myDates.length > 0);

    // Listen for storage changes (when new dates are created)
    const handleStorageChange = () => {
      const updatedDates = JSON.parse(localStorage.getItem('myDates') || '[]');
      setHasMyDates(updatedDates.length > 0);
    };

    window.addEventListener('storage', handleStorageChange);
    // Custom event for same-page updates
    window.addEventListener('myDatesUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('myDatesUpdated', handleStorageChange);
    };
  }, [location]);

  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-rose-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <span className="font-playfair text-2xl font-bold text-rose-900">
              PlanYourDates
            </span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            {/* My Dates Link (conditional) */}
            {hasMyDates && (
              <Link
                to="/my-dates"
                className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === '/my-dates'
                    ? 'bg-rose-50 text-rose-600'
                    : 'text-slate-600 hover:bg-rose-50 hover:text-rose-500'
                }`}
              >
                <Calendar className="w-4 h-4" />
                My Dates
              </Link>
            )}

            {/* Create Date Button */}
            <Link
              to="/create"
              className="flex items-center gap-2 px-4 py-2 bg-rose-500 text-white rounded-lg text-sm font-semibold hover:bg-rose-600 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Create Date</span>
              <span className="sm:hidden">Create</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
