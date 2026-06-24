import { useState, useEffect } from 'react';
import { Menu, X, Church, Heart, Phone, MapPin, Calendar, Award, Share2 } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  churchName: string;
  onOpenSettings: () => void;
}

export default function Header({ churchName, onOpenSettings }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Accueil', href: '#accueil', icon: Church },
    { label: 'Présentation', href: '#presentation', icon: Award },
    { label: 'Nos Cultes', href: '#cultes', icon: Calendar },
    { label: 'Réseaux', href: '#reseaux', icon: Share2 },
    { label: 'Localisation', href: '#localisation', icon: MapPin },
    { label: 'Contact', href: '#contact', icon: Phone },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0624]/95 backdrop-blur-md shadow-lg border-b border-purple-900/40 py-3'
          : 'bg-gradient-to-b from-slate-950/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Section - displaying the original uploaded logo image completely and uncropped */}
          <a href="#accueil" className="flex items-center focus:outline-none transition-transform duration-300 hover:scale-[1.02] shrink-0">
            <Logo className="h-12 xs:h-14 sm:h-[75px] md:h-[80px]" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-yellow-400 hover:bg-white/5 transition-all"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </a>
              );
            })}
            <button
              id="header-settings-btn"
              onClick={onOpenSettings}
              className="ml-3 px-4 py-2 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 hover:opacity-90 text-white rounded-full text-xs font-semibold shadow-md transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              Secrétariat
            </button>
          </nav>

          {/* Mobile Menu Toggler */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenSettings}
              className="p-2 bg-purple-950/40 text-purple-400 border border-purple-900/50 rounded-lg text-xs"
              title="Configurer les numéros de contact"
            >
              Secrétariat
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0d092c] border-b border-purple-900/40 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all border-l-2 border-transparent hover:border-purple-500"
                >
                  <Icon className="h-5 w-5 text-purple-400" />
                  {item.label}
                </a>
              );
            })}
            <div className="pt-4 px-4">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenSettings();
                }}
                className="w-full py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2"
              >
                <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                Numéros du Secrétariat
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
