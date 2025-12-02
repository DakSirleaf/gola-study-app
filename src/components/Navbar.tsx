import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="w-full bg-gradient-to-r from-[#4CAF50] via-[#66BB6A] to-[#4CAF50] shadow-md backdrop-blur-sm" style={{ background: 'linear-gradient(135deg, #43A047 0%, #66BB6A 50%, #43A047 100%)' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-11">
          <div className="flex items-center space-x-0.5">
            {/* Brand Name */}
            <Link
              to="/"
              className="text-white font-bold text-lg tracking-tight px-3 py-1.5 mr-3"
            >
              GOLA
            </Link>

            {/* Navigation Links */}
            <Link
              to="/"
              className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all ${
                isActive('/')
                  ? 'bg-white/95 text-[#43A047] shadow-sm'
                  : 'text-white/90 hover:bg-white/20 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              to="/study"
              className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all ${
                isActive('/study')
                  ? 'bg-white/95 text-[#43A047] shadow-sm'
                  : 'text-white/90 hover:bg-white/20 hover:text-white'
              }`}
            >
              Study
            </Link>
            <Link
              to="/exam"
              className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all ${
                isActive('/exam')
                  ? 'bg-white/95 text-[#43A047] shadow-sm'
                  : 'text-white/90 hover:bg-white/20 hover:text-white'
              }`}
            >
              Exam
            </Link>
            <Link
              to="/analytics"
              className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all ${
                isActive('/analytics')
                  ? 'bg-white/95 text-[#43A047] shadow-sm'
                  : 'text-white/90 hover:bg-white/20 hover:text-white'
              }`}
            >
              Analytics
            </Link>
            <Link
              to="/schedule"
              className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all ${
                isActive('/schedule')
                  ? 'bg-white/95 text-[#43A047] shadow-sm'
                  : 'text-white/90 hover:bg-white/20 hover:text-white'
              }`}
            >
              Schedule
            </Link>
            <Link
              to="/about"
              className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all ${
                isActive('/about')
                  ? 'bg-white/95 text-[#43A047] shadow-sm'
                  : 'text-white/90 hover:bg-white/20 hover:text-white'
              }`}
            >
              About
            </Link>
          </div>

          {/* Right side - branding */}
          <div className="hidden sm:flex items-center">
            <span className="text-xs text-white/80">
              by <span className="text-white font-semibold">Kola Lab</span>
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
