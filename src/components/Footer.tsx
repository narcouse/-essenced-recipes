import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Mail, MapPin, Instagram, Youtube, Twitter } from 'lucide-react';
import { COMPANY_INFO, ROUTES } from '../lib/constants';

export const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-brand-orange p-2 rounded-lg">
              <UtensilsCrossed className="text-white w-6 h-6" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight">MIACOOK</span>
          </Link>
          <p className="text-gray-400 leading-relaxed text-sm">
            Elevating food brands through premium recipe content, mouth-watering visuals, and strategic digital publishing.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange transition-colors">
              <Youtube size={18} />
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange transition-colors">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-lg mb-6">Explore</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link to={ROUTES.SERVICES} className="hover:text-white transition-colors">Services</Link></li>
            <li><Link to={ROUTES.PORTFOLIO} className="hover:text-white transition-colors">Portfolio</Link></li>
            <li><Link to={ROUTES.PRICING} className="hover:text-white transition-colors">Pricing</Link></li>
            <li><Link to={ROUTES.ABOUT} className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to={ROUTES.BLOG} className="hover:text-white transition-colors">Blog</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-bold text-lg mb-6">Legal</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link to={ROUTES.PRIVACY} className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to={ROUTES.TERMS} className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            <li><Link to={ROUTES.REFUND} className="hover:text-white transition-colors">Refund Policy</Link></li>
            <li><Link to={ROUTES.COOKIE} className="hover:text-white transition-colors">Cookie Policy</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-6">
          <h4 className="font-bold text-lg">Contact Us</h4>
          <div className="flex items-start gap-3 text-sm text-gray-400">
            <MapPin className="text-brand-orange shrink-0" size={20} />
            <span>{COMPANY_INFO.address}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-400">
            <Mail className="text-brand-orange shrink-0" size={20} />
            <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-gray-500">© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
        <div className="flex gap-8">
          <Link to={ROUTES.PRIVACY} className="nav-link text-gray-500 hover:text-white">Privacy</Link>
          <Link to={ROUTES.TERMS} className="nav-link text-gray-500 hover:text-white">Terms</Link>
          <Link to={ROUTES.COOKIE} className="nav-link text-gray-500 hover:text-white">Cookies</Link>
        </div>
      </div>
    </footer>
  );
};
