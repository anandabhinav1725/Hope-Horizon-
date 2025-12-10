import React, { useState, useEffect } from 'react';
import { ViewState, AccessibilityState } from '../types';
import { Menu, X, Heart, Sun, Type, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, MessageCircle } from 'lucide-react';

interface LayoutProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
  a11y: AccessibilityState;
  setA11y: React.Dispatch<React.SetStateAction<AccessibilityState>>;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onNavigate, children, a11y, setA11y }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; view: ViewState }[] = [
    { label: 'Home', view: 'HOME' },
    { label: 'About', view: 'ABOUT' },
    { label: 'Programs', view: 'PROGRAMS' },
    { label: 'Gallery', view: 'GALLERY' },
    { label: 'Volunteer', view: 'VOLUNTEER' },
    { label: 'Contact', view: 'CONTACT' },
  ];

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const toggleHighContrast = () => setA11y(prev => ({ ...prev, highContrast: !prev.highContrast }));
  const toggleLargeText = () => setA11y(prev => ({ ...prev, largeText: !prev.largeText }));

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${a11y.highContrast ? 'high-contrast' : ''} ${a11y.largeText ? 'text-large' : ''}`}>
      {/* Accessibility Bar */}
      <div className="bg-slate-900 text-white px-4 py-2 text-xs flex justify-end gap-4 items-center">
        <span>Accessibility:</span>
        <button onClick={toggleLargeText} className="flex items-center gap-1 hover:text-primary-300 transition-colors">
          <Type size={14} /> {a11y.largeText ? 'Normal Text' : 'Large Text'}
        </button>
        <button onClick={toggleHighContrast} className="flex items-center gap-1 hover:text-primary-300 transition-colors">
          <Sun size={14} /> {a11y.highContrast ? 'Normal Contrast' : 'High Contrast'}
        </button>
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-white py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => handleNav('HOME')}
          >
            <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white">
              <Heart fill="white" size={20} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-800">Hope<span className="text-primary-600">Horizon</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button 
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`font-medium transition-colors ${currentView === item.view ? 'text-primary-600' : 'text-slate-600 hover:text-primary-600'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => handleNav('DONATE')}
              className="bg-secondary-500 hover:bg-secondary-600 text-white px-6 py-2.5 rounded-full font-semibold transition-transform hover:scale-105 shadow-md flex items-center gap-2"
            >
              Donate Now <Heart size={16} fill="white" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-slate-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t shadow-lg py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <button 
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`px-6 py-3 text-left font-medium ${currentView === item.view ? 'bg-primary-50 text-primary-600' : 'text-slate-600'}`}
              >
                {item.label}
              </button>
            ))}
            <div className="px-6 py-3">
              <button 
                onClick={() => handleNav('DONATE')}
                className="w-full bg-secondary-500 text-white px-6 py-3 rounded-xl font-bold text-center"
              >
                Donate Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white">
                  <Heart fill="white" size={16} />
                </div>
                <span className="text-xl font-bold text-white">Hope<span className="text-primary-500">Horizon</span></span>
              </div>
              <p className="mb-6 leading-relaxed text-sm">
                Dedicated to building a world where every individual has access to education, food, and a healthy environment.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors"><Twitter size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors"><Youtube size={18} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => handleNav('ABOUT')} className="hover:text-primary-400">About Us</button></li>
                <li><button onClick={() => handleNav('PROGRAMS')} className="hover:text-primary-400">Our Programs</button></li>
                <li><button onClick={() => handleNav('VOLUNTEER')} className="hover:text-primary-400">Volunteer</button></li>
                <li><button onClick={() => handleNav('CONTACT')} className="hover:text-primary-400">Contact</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin className="text-primary-500 shrink-0" size={18} />
                  <span>123 Hope Street, Humanitarian Hub, NY 10012, USA</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="text-primary-500 shrink-0" size={18} />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex gap-3">
                  <Mail className="text-primary-500 shrink-0" size={18} />
                  <span>contact@hopehorizon.org</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Newsletter</h4>
              <p className="text-xs mb-4">Subscribe for impact updates and stories of change.</p>
              <div className="flex flex-col gap-2">
                <input type="email" placeholder="Your email address" className="bg-slate-800 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500" />
                <button className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg text-sm transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; 2024 Hope Horizon NGO. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Financial Reports</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp / Action Button */}
      <a href="#" className="fixed bottom-6 left-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center gap-2">
        <MessageCircle size={24} />
      </a>
      
      {/* Sticky Mobile Donate (only visible on small screens when scrolled) */}
      <div className={`fixed bottom-0 left-0 w-full p-4 bg-white border-t md:hidden transition-transform duration-300 z-50 ${scrolled ? 'translate-y-0' : 'translate-y-full'}`}>
         <button 
           onClick={() => handleNav('DONATE')}
           className="w-full bg-secondary-500 text-white py-3 rounded-xl font-bold shadow-lg"
         >
           Donate Now
         </button>
      </div>
    </div>
  );
};