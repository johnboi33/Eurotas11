import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {PROJECTS} from '../data/portfolioData';
import {ProjectCard} from './ProjectCard';

export function ProjectsSection() {
  const handleDiscussProject = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const [featuredProject, ...supportingProjects] = PROJECTS;

  return (
    <section
      id="projects"
      className="border-b border-[#D4AF37]/20 bg-[#0B2347]/45 py-16 sm:py-20 lg:py-24 text-[#F5F7FA]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* 3-part header row: Title | Summary | Action */}
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 border-b border-[#D4AF37]/20 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37]">
              FEATURED WORK
            </p>
            <h2 className="mt-3 font-display text-balance text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
              Projects &amp; Development Work
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A7B5CA] sm:text-base">
            A collection of practical development projects and systems I&apos;m building.
          </p>

          <a
            href="#contact"
            onClick={handleDiscussProject}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 self-start rounded-full border border-[#D4AF37]/60 bg-[#07152E] px-5 py-2 text-xs font-semibold text-[#FFB000] transition-colors hover:bg-[#FFB000] hover:text-[#07152E] whitespace-nowrap shrink-0 lg:self-auto"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Featured project card + balanced supporting cards */}
        <div className="mt-10 space-y-8">
          {featuredProject && <ProjectCard project={featuredProject} featured />}

          {supportingProjects.length > 0 && (
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
              {supportingProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
