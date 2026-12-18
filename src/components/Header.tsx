import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'shop', label: 'Shop My Looks' },
  { route: 'fashion', label: 'Fashion' },
  { route: 'beauty', label: 'Beauty & Lifestyle' },
  { route: 'about', label: 'About Me' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DDD2] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif text-2xl font-medium tracking-tight text-[#2C221E] whitespace-nowrap shrink-0"
        >
          Ramsha Sindhu
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleSelect(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'font-medium text-[#2C221E]'
                    : 'text-[#5E4B3E] hover:text-[#2C221E]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-[#2C221E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('collaborations')}
            className={`hidden md:inline-flex min-h-[40px] items-center justify-center px-5 py-2 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 ${
              activeRoute === 'collaborations'
                ? 'bg-[#4A3B32] text-white'
                : 'bg-[#2C221E] text-white hover:bg-[#4A3B32]'
            }`}
          >
            Collaborations
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#2C221E] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E5DDD2] bg-[#FAF8F5] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelect(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between px-2 text-left text-base ${
                    isActive ? 'font-medium text-[#2C221E]' : 'text-[#5E4B3E]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#8D7B6E]">Current</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('collaborations')}
              className="mt-3 flex min-h-[44px] items-center justify-center bg-[#2C221E] px-4 py-2.5 text-sm font-medium text-white"
            >
              Collaborations
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
