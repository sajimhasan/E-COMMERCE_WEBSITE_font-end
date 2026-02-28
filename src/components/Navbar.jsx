import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

const Navbar = ({ onCartClick }) => {
  const { getTotalItems } = useCart();

  return (
    <nav className="bg-gray-900 shadow-lg fixed top-0 left-0 right-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="hidden md:flex justify-between items-center h-16">
          {/* Left side: Logo and Cart */}
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-2xl font-bold text-white hover:text-blue-400 transition-colors duration-200">
              E-Shop
            </Link>
            <button
              onClick={onCartClick}
              className="relative text-gray-300 hover:text-white hover:bg-gray-800 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3" />
              </svg>
              Cart
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>

          {/* Right side: Admin Dashboard Button */}
          <Link to="/admin">
            <button className="bg-transparent border border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-500 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">
              Admin Dashboard
            </button>
          </Link>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden flex flex-col space-y-3 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-white hover:text-blue-400 transition-colors duration-200">
              E-Shop
            </Link>
            <button
              onClick={onCartClick}
              className="relative text-gray-300 hover:text-white hover:bg-gray-800 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3" />
              </svg>
              Cart
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
          <div className="flex justify-center">
            <Link to="/admin">
              <button className="bg-transparent border border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-500 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                Admin Dashboard
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};


export default Navbar;