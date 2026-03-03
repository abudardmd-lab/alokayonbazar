import React from "react";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";

export const Footer: React.FC = () => {
  const { settings } = useSettings();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Newsletter */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-2xl">
                A
              </div>
              <span className="text-2xl font-bold text-white">
                {settings.storeName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Your one-stop shop for premium quality products. We bring the market to your doorstep with vibrant style and unmatched service.
            </p>
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Subscribe to our Newsletter</h4>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-orange-500 transition-all"
                />
                <button className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg transition-colors">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-2">
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Customer Service</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/help-center" className="hover:text-orange-500 transition-colors">Help Center</Link></li>
                <li><Link to="/return-policy" className="hover:text-orange-500 transition-colors">Return Policy</Link></li>
                <li><Link to="/warranty-policy" className="hover:text-orange-500 transition-colors">Warranty Policy</Link></li>
                <li><Link to="/emi-policy" className="hover:text-orange-500 transition-colors">EMI Policy</Link></li>
                <li><Link to="/reviews" className="hover:text-orange-500 transition-colors">Customer Reviews</Link></li>
                <li><Link to="/shipping-info" className="hover:text-orange-500 transition-colors">Shipping Info</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">About Us</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/our-story" className="hover:text-orange-500 transition-colors">Our Story</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-orange-500 transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms-conditions" className="hover:text-orange-500 transition-colors">Terms & Conditions</Link></li>
                <li><Link to="/contact-us" className="hover:text-orange-500 transition-colors">Contact Us</Link></li>
              </ul>
            </div>
          </div>

          {/* Contact & Social */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white mb-6">Contact Information</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-slate-400">123 Market Street, Sector 7, Uttara, Dhaka-1230, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-slate-400">{settings.storePhone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-slate-400">{settings.storeEmail}</span>
              </li>
            </ul>
            <div className="flex space-x-4 pt-4">
              {settings.socialLinks.facebook && (
                <a href={settings.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {settings.socialLinks.instagram && (
                <a href={settings.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {settings.socialLinks.twitter && (
                <a href={settings.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider text-center md:text-left">Secure Payment Methods</h4>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 bg-white p-3 rounded-xl shadow-inner">
              <img src="https://securepay.sslcommerz.com/public/image/SSLCommerz-Pay-With-logo-All-Size-01.png" alt="SSLCommerz Payment Methods" className="h-12 object-contain" />
            </div>
          </div>
          <div className="text-center md:text-right space-y-2">
            <p className="text-sm text-slate-500">&copy; {new Date().getFullYear()} {settings.storeName}. All rights reserved.</p>
            {settings.developerInfo?.enabled && (
              <p className="text-xs text-slate-600">
                Developed by <a href={settings.developerInfo.link} target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">{settings.developerInfo.name}</a>
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
