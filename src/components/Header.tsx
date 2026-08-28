import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center">
        <a href="#home" className="flex items-center gap-4 group">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-ochre-light to-ochre flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
            <svg viewBox="0 0 40 40" className="w-9 h-9 text-white drop-shadow-md" fill="currentColor">
              <circle cx="20" cy="20" r="6" />
              <circle cx="20" cy="8" r="3" opacity="0.8" />
              <circle cx="8" cy="20" r="3" opacity="0.8" />
              <circle cx="32" cy="20" r="3" opacity="0.8" />
              <circle cx="20" cy="32" r="3" opacity="0.8" />
              <line x1="20" y1="11" x2="20" y2="14" stroke="currentColor" strokeWidth="1.5" />
              <line x1="11" y1="20" x2="14" y2="20" stroke="currentColor" strokeWidth="1.5" />
              <line x1="26" y1="20" x2="29" y2="20" stroke="currentColor" strokeWidth="1.5" />
              <line x1="20" y1="26" x2="20" y2="29" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <div>
            <span className="font-display text-2xl md:text-3xl font-black text-ink">
              ACCOUNTABILITY <span className="text-ochre-dark">QLD</span>
            </span>
            <p className="text-sm text-earth-light font-medium">Culture • Truth • Justice</p>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex gap-8 font-medium text-earth-dark">
          <a href="#home" className="py-2 hover:text-ochre-dark transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-ochre-dark hover:after:w-full after:transition-all">Home</a>
          <a href="#story" className="py-2 hover:text-ochre-dark transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-ochre-dark hover:after:w-full after:transition-all">My Story</a>
          <a href="#timeline" className="py-2 hover:text-ochre-dark transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-ochre-dark hover:after:w-full after:transition-all">Timeline</a>
          <a href="#handbook" className="py-2 hover:text-ochre-dark transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-ochre-dark hover:after:w-full after:transition-all">Handbook</a>
          <a href="#faq" className="py-2 hover:text-ochre-dark transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-ochre-dark hover:after:w-full after:transition-all">FAQ</a>
          <a href="#petition" className="py-2 text-ochre-dark font-bold relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-ochre-dark">✍️ Petition</a>
          <a href="#comments" className="py-2 hover:text-ochre-dark transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-ochre-dark hover:after:w-full after:transition-all">Voices</a>
          <a href="#resources" className="py-2 hover:text-ochre-dark transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-ochre-dark hover:after:w-full after:transition-all">Resources</a>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-ink p-2 hover:text-ochre-dark cursor-pointer"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-ochre/20 px-4 py-4 shadow-inner">
          <nav className="flex flex-col gap-4 font-medium text-earth-dark">
            <a href="#home" onClick={() => setIsOpen(false)} className="py-2 border-b border-ochre/10 hover:text-ochre-dark">Home</a>
            <a href="#story" onClick={() => setIsOpen(false)} className="py-2 border-b border-ochre/10 hover:text-ochre-dark">My Story</a>
            <a href="#timeline" onClick={() => setIsOpen(false)} className="py-2 border-b border-ochre/10 hover:text-ochre-dark">Timeline</a>
            <a href="#handbook" onClick={() => setIsOpen(false)} className="py-2 border-b border-ochre/10 hover:text-ochre-dark">Handbook</a>
            <a href="#faq" onClick={() => setIsOpen(false)} className="py-2 border-b border-ochre/10 hover:text-ochre-dark">FAQ</a>
            <a href="#petition" onClick={() => setIsOpen(false)} className="py-2 border-b border-ochre/10 text-ochre-dark font-bold">✍️ Petition — Sign Now</a>
            <a href="#comments" onClick={() => setIsOpen(false)} className="py-2 border-b border-ochre/10 hover:text-ochre-dark">Guest Voices</a>
            <a href="#resources" onClick={() => setIsOpen(false)} className="py-2 hover:text-ochre-dark">Resources & Support</a>
          </nav>
        </div>
      )}
    </header>
  );
}
