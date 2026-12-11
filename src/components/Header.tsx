import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavSection } from '../types';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onRequestAccess: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'detection', label: 'Detection' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'deployments', label: 'Deployments' },
  { id: 'request-access', label: 'Request Access' },
];

export function Header({ activeSection, onNavigate, onRequestAccess }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    setMobileMenuOpen(false);
    if (section === 'request-access') {
      onRequestAccess();
      return;
    }
    onNavigate(section);
  };

  return (
    <header className="relative z-30 w-full" data-purpose="header-navigation">
      <div className="flex items-center justify-between gap-8 w-full">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="flex items-center space-x-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green rounded-lg px-1 py-0.5 whitespace-nowrap shrink-0"
          data-purpose="brand-logo"
        >
          <span className="font-bold text-xl tracking-tight text-fir-green">MotoGuard</span>
          <span className="inline-block w-2 h-2 rounded-full bg-fir-green translate-y-[1px] ring-2 ring-kiwi-green" />
        </button>

        {/* Zone 2: Center Floating Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center space-x-1 bg-white/80 backdrop-blur-md px-2 py-1.5 rounded-full border border-frosted-green/60 shadow-pill"
          data-purpose="primary-navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (activeSection === 'overview' && item.id === 'integrations');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green ${
                  isActive
                    ? 'text-fir-green bg-kiwi-green/45 border border-kiwi-green'
                    : 'text-muted hover:text-fir-green border border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestAccess();
            }}
            className="inline-flex items-center text-xs font-medium bg-fir-green text-white hover:bg-fir-green-dark px-5 py-2.5 rounded-full transition duration-150 shadow-sm border border-fir-green-dark group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fir-green focus-visible:ring-offset-2"
          >
            <span>Book a demo</span>
            <span className="ml-1.5 inline-flex items-center text-kiwi-green group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <line x1="7" x2="17" y1="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/85 border border-frosted-green/80 text-fir-green hover:bg-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 bg-white/95 backdrop-blur-md rounded-2xl border border-frosted-border p-3 shadow-glass-elevated">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                    isActive
                      ? 'bg-kiwi-green/50 text-fir-green'
                      : 'text-muted hover:text-fir-green hover:bg-canvas-tint'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
