import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { ROUTES, COMPANY_INFO } from '../lib/constants';

const navLinks = [
  { name: 'Home', href: ROUTES.HOME },
  { name: 'About', href: ROUTES.ABOUT },
  { name: 'Services', href: ROUTES.SERVICES },
  { name: 'Pricing', href: ROUTES.PRICING },
  { name: 'Portfolio', href: ROUTES.PORTFOLIO },
  { name: 'Blog', href: ROUTES.BLOG },
  { name: 'Contact', href: ROUTES.CONTACT },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4',
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-brand-dark p-2 rounded-lg group-hover:bg-brand-orange transition-colors">
            <UtensilsCrossed className="text-white w-6 h-6" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-brand-dark">
            MIACOOK
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                'nav-link',
                location.pathname === link.href ? 'text-brand-orange' : 'text-text-dark opacity-60 hover:opacity-100'
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to={ROUTES.CONTACT}
            className="pill-btn"
          >
            Start Your Project
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-brand-dark"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white mt-4 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    'text-lg font-medium py-2 border-b border-brand-beige last:border-0',
                    location.pathname === link.href ? 'text-brand-orange' : 'text-text-dark'
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to={ROUTES.CONTACT}
                className="bg-brand-dark text-white text-center py-4 rounded-xl font-bold mt-2"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
