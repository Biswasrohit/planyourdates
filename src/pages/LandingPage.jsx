import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Share2, Heart, Clock, DollarSign, Sparkles } from 'lucide-react';
import TemplateGrid from '../components/templates/TemplateGrid';

export default function LandingPage() {
  const navigate = useNavigate();

  const handleSelectTemplate = (template) => {
    navigate('/create', { state: { template } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-blush-50">
      {/* Simple Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-rose-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="w-6 h-6 text-rose-500" fill="currentColor" />
            <h1 className="text-2xl font-playfair font-bold text-rose-900">PlanYourDates</h1>
          </div>
          <Link
            to="/create"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-rose-500 text-white rounded-full text-sm font-semibold hover:bg-rose-600 transition-colors shadow-sm hover:shadow-md"
          >
            Create Date
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold text-rose-900 mb-6">
            Plan Your Perfect Date
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 mb-8">
            Create beautiful date itineraries in minutes. No signup required.
          </p>

          <Link
            to="/create"
            className="inline-flex items-center px-8 py-4 bg-rose-500 text-white rounded-full text-lg font-semibold hover:bg-rose-600 transition-colors shadow-lg hover:shadow-xl"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Create Your First Date
          </Link>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-600">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              No signup required
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Share with anyone
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Free to use
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-playfair font-bold text-center text-rose-900 mb-16">
            How It Works
          </h3>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-8 h-8 text-rose-500" />
              </div>
              <h4 className="text-xl font-semibold text-rose-900 mb-3">1. Plan Your Date</h4>
              <p className="text-slate-600">
                Add activities, times, and locations. Build a timeline that flows perfectly.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Share2 className="w-8 h-8 text-rose-500" />
              </div>
              <h4 className="text-xl font-semibold text-rose-900 mb-3">2. Get a Shareable Link</h4>
              <p className="text-slate-600">
                Instantly get a unique link that anyone can access. No accounts needed.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-rose-500" fill="currentColor" />
              </div>
              <h4 className="text-xl font-semibold text-rose-900 mb-3">3. Share With Your Date</h4>
              <p className="text-slate-600">
                Send the link via text, email, or share it directly. They can view and edit together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Templates Section */}
      <section className="bg-gradient-to-br from-blush via-rose-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-playfair font-bold text-rose-900 mb-4">
              Start with a Template
            </h3>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Not sure where to start? Choose from our curated date ideas and customize to your liking.
            </p>
          </div>

          <TemplateGrid
            onSelectTemplate={handleSelectTemplate}
            maxDisplay={4}
          />
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-playfair font-bold text-center text-rose-900 mb-16">
            Everything You Need
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-rose-100">
              <Clock className="w-10 h-10 text-rose-500 mb-4" />
              <h4 className="text-lg font-semibold text-rose-900 mb-2">Timeline Builder</h4>
              <p className="text-slate-600 text-sm">
                Visualize your date with a beautiful timeline. Add start times, end times, and durations.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-rose-100">
              <DollarSign className="w-10 h-10 text-rose-500 mb-4" />
              <h4 className="text-lg font-semibold text-rose-900 mb-2">Budget Tracking</h4>
              <p className="text-slate-600 text-sm">
                Set estimated costs for each activity. Keep your date within budget.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-rose-100">
              <Share2 className="w-10 h-10 text-rose-500 mb-4" />
              <h4 className="text-lg font-semibold text-rose-900 mb-2">Easy Sharing</h4>
              <p className="text-slate-600 text-sm">
                Copy link, share via text, or use native share. Works on all devices.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-rose-100">
              <Calendar className="w-10 h-10 text-rose-500 mb-4" />
              <h4 className="text-lg font-semibold text-rose-900 mb-2">Countdown Timer</h4>
              <p className="text-slate-600 text-sm">
                See how many days until your date. Build excitement together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-rose-500 to-pink-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-playfair font-bold text-white mb-6">
            Ready to Plan Something Special?
          </h3>
          <p className="text-xl text-rose-50 mb-8 max-w-2xl mx-auto">
            Create your first date itinerary in minutes. No credit card, no signup, no hassle.
          </p>
          <Link
            to="/create"
            className="inline-flex items-center px-8 py-4 bg-white text-rose-500 rounded-full text-lg font-semibold hover:bg-rose-50 transition-colors shadow-lg hover:shadow-xl"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Heart className="w-5 h-5 text-rose-500" fill="currentColor" />
              <span className="font-semibold text-white">PlanYourDates</span>
            </div>
            <div className="text-sm text-center md:text-right">
              <p>Built for Start-Up Studio</p>
              <p className="mt-1">Create beautiful date itineraries, no signup required</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
