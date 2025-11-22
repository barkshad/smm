import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icon } from './Icons';

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "text-brand-400 font-semibold" : "text-gray-400 hover:text-white";

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col font-sans text-gray-100 selection:bg-brand-500 selection:text-white">
      {/* Navigation */}
      <header className="fixed w-full z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <span className="font-bold text-white text-xl">F</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Flash <span className="text-brand-400">Fame</span></span>
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className={isActive('/')}>Home</Link>
              <Link to="/services" className={isActive('/services')}>Services</Link>
              <Link to="/about" className={isActive('/about')}>About</Link>
              <Link to="/faq" className={isActive('/faq')}>FAQ</Link>
              <Link to="/contact" className={isActive('/contact')}>Contact</Link>
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                   <Link to={user.role === 'ADMIN' ? "/admin" : "/dashboard"} className="px-4 py-2 rounded-md text-sm font-medium bg-brand-600 text-white hover:bg-brand-500 transition-colors shadow-lg shadow-brand-900/20">
                    Dashboard
                  </Link>
                  <button onClick={logout} className="text-gray-400 hover:text-white text-sm font-medium">
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="text-gray-300 hover:text-white font-medium text-sm transition-colors">Log in</Link>
                  <Link to="/register" className="px-4 py-2 rounded-md text-sm font-medium bg-white text-dark-bg hover:bg-gray-100 transition-colors">
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-300 hover:text-white p-2">
              <Icon name={isMobileMenuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-dark-card border-b border-dark-border animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800">Home</Link>
              <Link to="/services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800">Services</Link>
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800">Login</Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-dark-bg border-t border-dark-border mt-auto">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                 <div className="w-6 h-6 bg-brand-600 rounded flex items-center justify-center">
                    <span className="font-bold text-white text-xs">F</span>
                  </div>
                <span className="font-bold text-lg text-white">Flash Fame</span>
              </div>
              <p className="text-gray-400 text-sm">
                The #1 Automated Social Media Marketing Panel. 
                Boost your presence instantly.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/services" className="hover:text-brand-400">Services</Link></li>
                <li><Link to="/api" className="hover:text-brand-400">API</Link></li>
                <li><Link to="/login" className="hover:text-brand-400">Sign In</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/contact" className="hover:text-brand-400">Contact Us</Link></li>
                <li><Link to="/faq" className="hover:text-brand-400">FAQ</Link></li>
                <li><Link to="/terms" className="hover:text-brand-400">Terms of Service</Link></li>
              </ul>
            </div>

             <div>
              <h3 className="font-semibold text-white mb-4">Accepted Payments</h3>
              <div className="flex gap-2 flex-wrap text-gray-400">
                  <div className="bg-dark-card border border-dark-border px-2 py-1 rounded text-xs">PayPal</div>
                  <div className="bg-dark-card border border-dark-border px-2 py-1 rounded text-xs">Crypto</div>
                  <div className="bg-dark-card border border-dark-border px-2 py-1 rounded text-xs">Card</div>
                  <div className="bg-dark-card border border-dark-border px-2 py-1 rounded text-xs">M-Pesa</div>
              </div>
            </div>
          </div>
          <div className="border-t border-dark-border mt-12 pt-8 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Flash Fame. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
