import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ItineraryProvider } from './context/ItineraryContext';
import Navbar from './components/layout/Navbar';

// Pages
import LandingPage from './pages/LandingPage';
import CreateItinerary from './pages/CreateItinerary';
import ItineraryDetail from './pages/ItineraryDetail';
import MyDates from './pages/MyDates';

// Layout Component
function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}

function App() {
  return (
    <Router>
      <ItineraryProvider>
        <Routes>
          {/* Landing page - no navbar */}
          <Route path="/" element={<LandingPage />} />

          {/* Create new itinerary */}
          <Route path="/create" element={<Layout><CreateItinerary /></Layout>} />

          {/* My Dates - localStorage history */}
          <Route path="/my-dates" element={<Layout><MyDates /></Layout>} />

          {/* View/edit itinerary by shareId */}
          <Route path="/date/:shareId" element={<Layout><ItineraryDetail /></Layout>} />

          {/* Catch all - redirect to landing page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ItineraryProvider>
    </Router>
  );
}

export default App;
