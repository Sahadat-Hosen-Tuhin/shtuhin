import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'ABOUT', href: '#about' },
  { name: 'PROJECTS', href: '/projects' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'CONTACT', href: '#contact' },
];

interface SiteHeaderProps {
  onHoverChange?: (isHovered: boolean) => void;
}

export const SiteHeader = ({ onHoverChange }: SiteHeaderProps) => {
  const { pathname } = useLocation();
  const sectionHref = (href: string) =>
    pathname === '/' ? href : `/${href}`;
  const handleHover = (isHovered: boolean) => onHoverChange?.(isHovered);

  return (
    <header className="relative flex w-full items-center justify-between pointer-events-auto">
      <Link
        to="/"
        onMouseEnter={() => handleHover(true)}
        onMouseLeave={() => handleHover(false)}
        className="text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase text-[#EAD8C7] transition-opacity hover:opacity-75"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        SH Tuhin
      </Link>

      <nav
        aria-label="Main navigation"
        className="absolute left-1/2 hidden -translate-x-1/2 items-center space-x-8 text-[11px] font-light uppercase tracking-[0.28em] text-[#C4B5A5] lg:flex lg:space-x-10"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {navItems.map((item) =>
          item.href === '/projects' ? (
            <Link
              key={item.name}
              to={item.href}
              onMouseEnter={() => handleHover(true)}
              onMouseLeave={() => handleHover(false)}
              className="group relative py-1 transition-colors duration-300 hover:text-[#FFF5EB]"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#D4AF37]/50 transition-all duration-300 group-hover:w-full" />
            </Link>
          ) : (
            <a
              key={item.name}
              href={sectionHref(item.href)}
              onMouseEnter={() => handleHover(true)}
              onMouseLeave={() => handleHover(false)}
              className="group relative py-1 transition-colors duration-300 hover:text-[#FFF5EB]"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#D4AF37]/50 transition-all duration-300 group-hover:w-full" />
            </a>
          ),
        )}
      </nav>

      <div className="ml-auto flex items-center space-x-2.5 sm:space-x-3 md:ml-0">
        <a
          href="https://www.linkedin.com/in/shtuhin272001/"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => handleHover(true)}
          onMouseLeave={() => handleHover(false)}
          className="group flex h-10 w-10 items-center justify-center rounded-sm border border-[#8C6D4F]/50 text-[#EAD8C7] shadow-[0_0_15px_rgba(212,175,55,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[#D4AF37] hover:text-[#FFF5EB]"
          title="SH Tuhin on LinkedIn"
          aria-label="SH Tuhin on LinkedIn"
        >
          <svg
            className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:scale-110"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.55 9h3.57v11.452H3.55z" />
          </svg>
        </a>

        <a
          href={sectionHref('#contact')}
          onMouseEnter={() => handleHover(true)}
          onMouseLeave={() => handleHover(false)}
          className="group flex min-h-10 items-center space-x-2 border border-[#8C6D4F]/50 px-3 py-2 text-[10px] font-light uppercase tracking-[0.18em] text-[#EAD8C7] backdrop-blur-sm transition-all duration-300 hover:border-[#D4AF37] sm:px-4 sm:text-[11px] sm:tracking-[0.24em]"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          <span>LET&apos;S TALK</span>
          <span className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      </div>
    </header>
  );
};
