"use client";
import Link from "next/link";
import { Mail, Phone, MapPin, Globe, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-950 text-gray-300">
      {/* Top Section: Newsletter/CTA */}
      <div className="border-b border-blue-900/50">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="max-w-md">
            <h3 className="text-white text-2xl font-bold">Stay Updated</h3>
            <p className="mt-2 text-gray-400">Subscribe for the latest news on West African trade regulations and CTN requirements.</p>
          </div>
          <div className="w-full md:w-auto flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-blue-900/30 border border-blue-800 rounded-lg px-4 py-3 w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2">
              Join <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Company Bio */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold italic">IT</span>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">Intelligent Tracking</span>
          </div>
          <p className="text-sm leading-relaxed">
            Intelligent Tracking Limited is a global logistics consultancy specialized in international trade facilitation, expedited customs clearance, and official CTN/ACD services.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholder */}
            <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center hover:bg-blue-600 transition cursor-pointer">
              <span className="text-xs">Li</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center hover:bg-blue-600 transition cursor-pointer">
              <span className="text-xs">Tw</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Logistics Services</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/ctn" className="hover:text-blue-400 transition">Cargo Tracking Note (CTN)</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition">Port Management</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition">Terminal Handling</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition">Documentation Services</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition">LDC Freight Solutions</Link></li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/about" className="hover:text-blue-400 transition">About Company</Link></li>
            <li><Link href="/tracking" className="hover:text-blue-400 transition">Track Shipment</Link></li>
            <li><Link href="/terms" className="hover:text-blue-400 transition">Terms & Conditions</Link></li>
            <li><Link href="/privacy" className="hover:text-blue-400 transition">Privacy Policy</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400 transition">Help Center</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold mb-6">Contact Support</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={20} className="text-blue-500 shrink-0" />
              <span>Elmfield Park, Bromley BR1 1LU, United Kingdom</span>
            </li>
            <li className="flex gap-3">
              <Phone size={20} className="text-blue-500 shrink-0" />
              <div className="flex flex-col">
                <span>+44 203 927 2864</span>
                <span>+44 753 402 5104</span>
              </div>
            </li>
            <li className="flex gap-3">
              <Mail size={20} className="text-blue-500 shrink-0" />
              <span>info@intelligent-tracking.net</span>
            </li>
            <li className="flex gap-3">
              <Globe size={20} className="text-blue-500 shrink-0" />
              <span>24/7 Global Helpline</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/20 py-6 border-t border-blue-900/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p>© {currentYear} Intelligent Tracking Limited. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span className="text-gray-500">Official GTMS Platform Partner</span>
            <span className="text-gray-500">ISO Certified Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}