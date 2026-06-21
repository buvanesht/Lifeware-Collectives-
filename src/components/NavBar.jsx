import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => (
  <nav className="bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm sticky top-0 z-50 transition-all duration-300">
    <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
      <div className="flex items-center">
        <Link to="/" className="flex items-center gap-4 text-primary-500 transition-all duration-300 hover:-translate-y-0.5 hover:text-secondary-500 no-underline">
          <span className="text-2xl animate-heartbeat drop-shadow-sm">❤️</span>
          <h2 className="font-bold bg-primary-gradient bg-clip-text text-transparent m-0 text-2xl">Lifeware Collective</h2>
        </Link>
      </div>
      
      <ul className="flex gap-6 items-center m-0 p-0 list-none">
        <li><Link to="/" className="text-gray-800 no-underline font-medium px-6 py-4 rounded-lg transition-all duration-300 hover:text-primary-500 hover:bg-primary-500/10 hover:-translate-y-0.5 relative after:content-[''] after:absolute after:bottom-0.5 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-gradient after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-4/5 whitespace-nowrap">Home</Link></li>
        <li><Link to="/donors" className="text-gray-800 no-underline font-medium px-6 py-4 rounded-lg transition-all duration-300 hover:text-primary-500 hover:bg-primary-500/10 hover:-translate-y-0.5 relative after:content-[''] after:absolute after:bottom-0.5 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-gradient after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-4/5 whitespace-nowrap">Find Donors</Link></li>
        <li><Link to="/register-donor" className="bg-primary-gradient text-white px-8 py-4 rounded-full shadow-md font-semibold transition-all duration-300 hover:bg-secondary-gradient hover:-translate-y-0.5 hover:shadow-lg no-underline whitespace-nowrap">Register as Donor</Link></li>
        <li><Link to="/ai" className="text-gray-800 no-underline font-medium px-6 py-4 rounded-lg transition-all duration-300 hover:text-primary-500 hover:bg-primary-500/10 hover:-translate-y-0.5 relative after:content-[''] after:absolute after:bottom-0.5 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-gradient after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-4/5 whitespace-nowrap">LifeLa AI</Link></li>
      </ul>
    </div>
  </nav>
);

export default NavBar;