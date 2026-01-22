import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';

export default function MyDates() {
  const [myDates, setMyDates] = useState([]);

  useEffect(() => {
    loadMyDates();
  }, []);

  const loadMyDates = () => {
    const dates = JSON.parse(localStorage.getItem('myDates') || '[]');
    setMyDates(dates);
  };

  const handleDelete = (shareId) => {
    const dates = myDates.filter(d => d.shareId !== shareId);
    localStorage.setItem('myDates', JSON.stringify(dates));
    setMyDates(dates);
    // Trigger event to update navbar
    window.dispatchEvent(new Event('myDatesUpdated'));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all saved dates? This will not delete the actual dates, just remove them from your browser history.')) {
      localStorage.removeItem('myDates');
      setMyDates([]);
      // Trigger event to update navbar
      window.dispatchEvent(new Event('myDatesUpdated'));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-blush-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-rose-500 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-rose-900 mb-2">
            My Dates
          </h1>
          <p className="text-slate-600">
            Dates you've created or viewed, saved in your browser
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> These dates are saved in your browser's local storage only.
            Clearing your browser data will remove this list (but won't delete the actual dates).
          </p>
        </div>

        {/* Clear All Button */}
        {myDates.length > 0 && (
          <div className="flex justify-end mb-4">
            <button
              onClick={handleClearAll}
              className="text-sm text-slate-600 hover:text-rose-500 underline"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Dates List */}
        {myDates.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <Calendar className="w-16 h-16 text-rose-300 mx-auto mb-4" />
            <h3 className="font-playfair text-xl font-semibold text-rose-900 mb-2">
              No dates saved yet
            </h3>
            <p className="text-slate-600 mb-6">
              Create your first date or view shared dates to see them here
            </p>
            <Link to="/create" className="btn-primary inline-flex">
              Create Your First Date
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {myDates.map((date, index) => (
              <motion.div
                key={date.shareId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={`/date/${date.shareId}`}
                  className="block bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-rose-100 group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-rose-900 group-hover:text-rose-600 transition-colors mb-2">
                        {date.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                        {date.createdAt && (
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>Created {formatDistanceToNow(new Date(date.createdAt), { addSuffix: true })}</span>
                          </div>
                        )}
                        {date.viewedAt && !date.createdAt && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>Viewed {formatDistanceToNow(new Date(date.viewedAt), { addSuffix: true })}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleDelete(date.shareId);
                      }}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Remove from list"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
