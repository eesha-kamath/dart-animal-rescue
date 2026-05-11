import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import './index.css';

import Home from './pages/Home';
import Animals from './pages/Animals';
import ReportRescue from './pages/ReportRescue';
import Donate from './pages/Donate';
import Admin from './pages/Admin';

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 flex flex-col">
        
        <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-emerald-100">
          <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="text-5xl">🐾</div>
              <div>
                <h1 className="text-3xl font-bold text-emerald-800 tracking-tight">D.A.R.T</h1>
                <p className="text-sm text-emerald-600 -mt-1 font-medium">Dodo Animal Rescue Team</p>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="flex gap-10 text-lg font-medium text-gray-700">
              <Link to="/" className="hover:text-emerald-700 transition-colors duration-200">Home</Link>
              <Link to="/animals" className="hover:text-emerald-700 transition-colors duration-200">Our Animals</Link>
              <Link to="/report-rescue" className="hover:text-emerald-700 transition-colors duration-200">Report Rescue</Link>
              <Link to="/donate" className="hover:text-emerald-700 transition-colors duration-200">Donate</Link>
            </div>

            {/* Admin Button */}
            <Link 
              to="/admin"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
            >
              {isAdminLoggedIn ? "Admin Panel" : "Admin Login"}
            </Link>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/animals" element={<Animals />} />
            <Route path="/report-rescue" element={<ReportRescue />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/admin" element={<Admin setIsAdminLoggedIn={setIsAdminLoggedIn} />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-emerald-900 text-white py-10 mt-auto">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-2xl">❤️</span>
              <p className="text-lg font-medium">Made with love for Pune's street animals</p>
            </div>
            <p className="text-emerald-300 text-sm">
              © 2026 Dodo Animal Rescue Team, Kothrud, Pune, Maharashtra
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
