import { Link } from 'react-router-dom';

const currentYear = new Date().getFullYear();

export const SiteFooter = () => (
  <footer className="relative w-full bg-black px-6 pb-16 pt-16 font-sans text-[#E8DFD8] selection:bg-[#cbb59d] selection:text-black sm:px-12 lg:px-20">
    <div className="relative z-10 mx-auto w-full max-w-7xl">
      <div className="border-t border-[#8C6D4F]/25 pt-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="text-center md:text-left">
            <Link
              to="/"
              className="text-xs font-semibold uppercase tracking-[0.3em] text-[#EAD8C7] transition-colors hover:text-[#D4AF37]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              SH Tuhin
            </Link>
            <p className="mt-2 text-[10px] tracking-wide text-[#8C7A69]">
              Software Engineer • Full Stack Developer • Software Architect
            </p>
          </div>

          <div className="flex justify-center gap-5 text-[10px] uppercase tracking-[0.16em] md:justify-end">
            <a
              href="https://www.linkedin.com/in/shtuhin272001/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A8988B] transition-colors hover:text-[#D4AF37]"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/Sahadat-Hosen-Tuhin"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A8988B] transition-colors hover:text-[#D4AF37]"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#8C6D4F]/15 pt-5 text-center">
          <p className="text-[10px] text-[#8C7A69]">
            © {currentYear} SH Tuhin. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </footer>
);
