import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import CalculatorResults from './pages/CalculatorResults';
import ThankYouPage from './pages/ThankYouPage';
import BookingPage from './pages/BookingPage';
import BlogIndex from './pages/BlogIndex';
import BlogPost from './pages/BlogPost';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/calculator/results" element={<CalculatorResults />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="/book-call" element={<BookingPage />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </div>
  );
}

export default App;
