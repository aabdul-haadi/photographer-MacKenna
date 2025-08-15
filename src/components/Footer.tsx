import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Camera, Heart, Sparkles, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-stone-100 via-amber-50 to-rose-50 border-t border-gradient-to-r from-amber-200 to-rose-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 group">
              <div className="relative">
                <Camera className="h-8 w-8 text-amber-600 group-hover:text-rose-600 transition-colors duration-300" />
                <Sparkles className="h-4 w-4 text-rose-500 absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="text-2xl font-serif font-bold tracking-wide bg-gradient-to-r from-amber-700 via-rose-600 to-purple-600 bg-clip-text text-transparent">
                Kenna Captures
              </div>
            </div>
            <p className="text-stone-600 text-sm leading-relaxed">
              Capturing life's precious moments across Southern Indiana with warmth, creativity, and professional excellence.
            </p>
            <div className="flex items-center space-x-2 text-stone-600">
              <MapPin className="h-4 w-4 text-amber-600" />
              <span className="text-sm">Serving 30+ mile radius from Southern Indiana</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-stone-800 font-bold text-lg flex items-center space-x-2">
              <Heart className="h-5 w-5 text-rose-600" />
              <span>Quick Links</span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <Link to="/" className="text-stone-600 hover:text-amber-700 transition-colors text-sm">
                Home
              </Link>
              <Link to="/about" className="text-stone-600 hover:text-amber-700 transition-colors text-sm">
                About
              </Link>
              <Link to="/portfolio" className="text-stone-600 hover:text-amber-700 transition-colors text-sm">
                Portfolio
              </Link>
              <Link to="/pricing" className="text-stone-600 hover:text-amber-700 transition-colors text-sm">
                Pricing
              </Link>
              <Link to="/booking" className="text-stone-600 hover:text-amber-700 transition-colors text-sm">
                Booking
              </Link>
              <Link to="/contact" className="text-stone-600 hover:text-amber-700 transition-colors text-sm">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="text-stone-800 font-bold text-lg flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              <span>Connect With Me</span>
            </h3>
            <div className="space-y-2">
              <a href="mailto:kennacapturesphotography@gmail.com" className="flex items-center space-x-2 text-stone-600 hover:text-amber-700 transition-colors text-sm">
                <Mail className="h-4 w-4" />
                <span>kennacapturesphotography@gmail.com</span>
              </a>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-600 hover:text-pink-600 transition-colors transform hover:scale-110 duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-stone-600 hover:text-blue-600 transition-colors transform hover:scale-110 duration-300">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gradient-to-r from-amber-200 to-rose-200 mt-8 pt-8 text-center text-stone-600 text-sm">
          <p>&copy; 2024 Kenna Captures Photography. All rights reserved. | Southern Indiana Photographer</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;