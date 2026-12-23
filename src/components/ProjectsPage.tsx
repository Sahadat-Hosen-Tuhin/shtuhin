import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { CustomCursor } from './CustomCursor';

export const ProjectsPage = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <main className="relative min-h-screen cursor-none overflow-hidden bg-black px-5 pb-16 pt-5 text-[#E8DFD8] selection:bg-[#cbb59d] selection:text-black sm:px-12 sm:pt-6 lg:px-16">
        <CustomCursor isHovered={isHovered} />
      <div className="pointer-events-none absolute left-1/4 top-40 h-[30rem] w-[30rem] rounded-full bg-[#D4AF37]/[0.04] blur-[160px]" />
      <div className="pointer-events-none absolute bottom-20 right-0 h-[28rem] w-[28rem] rounded-full bg-[#8C6D4F]/[0.06] blur-[150px]" />
      <div className="relative z-10">
        <SiteHeader onHoverChange={setIsHovered} />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-7xl pb-12 pt-16 sm:pb-16 sm:pt-24"
      >
        <div className="mb-5 flex items-center gap-4">
          <span
            className="text-[11px] font-medium uppercase tracking-[0.35em] text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            02 / PROJECT ARCHIVE
          </span>
          <div className="h-px w-20 bg-gradient-to-r from-[#D4AF37]/80 to-transparent" />
        </div>
        <h1
          className="text-[clamp(3.5rem,10vw,8rem)] uppercase leading-[0.82] tracking-tight"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          <span className="block bg-gradient-to-b from-white via-[#D5CBC0] to-[#605448] bg-clip-text text-transparent">
            Selected
          </span>
          <span className="block bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] bg-clip-text text-transparent">
            Projects.
          </span>
        </h1>
        <p
          className="mt-7 max-w-xl text-xs font-light leading-7 tracking-wide text-[#A8988B] sm:text-sm"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          A collection of digital products, platforms, and experiences built to
          solve real-world problems.
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
            className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#8C6D4F]/40 bg-[#0E0C0A] transition-colors duration-300 hover:border-[#D4AF37]/80"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-[#8C6D4F]/25 bg-[#050403]">
              <img
                src={project.image}
                alt={`${project.title} project preview`}
                className="h-full w-full object-cover object-top brightness-[0.8] transition duration-500 group-hover:scale-[1.04] group-hover:brightness-100"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0C0A] via-transparent to-black/10" />
              <span
                className="absolute bottom-2 right-4 text-7xl leading-none text-[#EAD8C7]/15"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {project.number}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="mb-3 text-[9px] font-mono uppercase tracking-[0.18em] text-[#D4AF37]">
                {project.category}
              </p>
              <h2
                className="mb-3 text-3xl uppercase leading-none text-white transition-colors group-hover:text-[#F7E7C4]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {project.title}
              </h2>
              <p
                className="mb-5 flex-1 text-xs font-light leading-6 text-[#BDB0A4]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2 border-t border-[#8C6D4F]/25 pt-4">
                {project.tech.slice(0, 5).map((technology) => (
                  <span
                    key={technology}
                    className="rounded-sm border border-[#8C6D4F]/35 bg-[#16120E] px-2 py-1 text-[9px] uppercase tracking-wider text-[#E8D7C5]"
                  >
                    {technology}
                  </span>
                ))}
                {project.tech.length > 5 && (
                  <span className="px-1 py-1 text-[9px] text-[#A8988B]">
                    +{project.tech.length - 5}
                  </span>
                )}
              </div>

              <div className="flex gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 flex-1 items-center justify-center border border-[#8C6D4F] bg-[#16120E] px-3 text-[9px] font-medium uppercase tracking-[0.16em] text-[#EAD8C7] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    SOURCE CODE <span className="ml-2">↗</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 flex-1 items-center justify-center border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-3 text-[9px] font-medium uppercase tracking-[0.16em] text-[#F7E7C4] transition-colors hover:bg-[#D4AF37] hover:text-black"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    LIVE DEMO <span className="ml-2">↗</span>
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      </main>
      <SiteFooter />
    </>
  );
};
