import {useState} from 'react';
import {ChevronDown, ChevronUp, ExternalLink, Image as ImageIcon} from 'lucide-react';
import {ProjectItem} from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
}

export function ProjectCard({project, featured = false}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const showScreenshot = Boolean(project.screenshotUrl) && !imageFailed;
  const panelId = `project-details-${project.id}`;

  return (
    <article
      className={`group overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
        featured
          ? 'grid grid-cols-1 lg:grid-cols-12 border-[#D4AF37]/50 bg-[#0B2347] shadow-[0_20px_48px_-24px_rgba(0,0,0,0.7)] hover:border-[#FFB000]'
          : 'flex flex-col border-[#00BFFF]/20 bg-[#0B2347]/85 hover:border-[#D4AF37]/60'
      }`}
    >
      {/* Screenshot frame or clearly marked visual placeholder */}
      <div
        className={`relative overflow-hidden bg-[#07152E] ${
          featured
            ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[260px] lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20'
            : 'aspect-[16/10] w-full border-b border-[#D4AF37]/20'
        }`}
      >
        {showScreenshot ? (
          <img
            src={project.screenshotUrl ?? ''}
            alt={project.screenshotAlt ?? `${project.title} screenshot`}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-5 bg-gradient-to-br from-[#0B2347] via-[#07152E] to-[#0B2347]">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
              <span>Project Visual Placeholder</span>
              <span className="text-[#00BFFF]">{project.status}</span>
            </div>

            <div className="my-auto flex flex-col items-center justify-center py-4 text-center">
              <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#00BFFF]/45 bg-[#0B2347] text-[#00BFFF]">
                <ImageIcon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              </div>
              <p className="font-display text-sm font-semibold text-[#F5F7FA]">
                Screenshot Pending
              </p>
              <p className="mt-1 max-w-[220px] text-[11px] leading-snug text-[#A7B5CA]">
                Add screenshotUrl in src/data/portfolioData.ts when ready
              </p>
            </div>

            <div className="h-px w-full bg-[#D4AF37]/35" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Subheading + Heading + Collapsible Description */}
      <div
        className={`flex flex-col justify-between p-6 sm:p-7 ${
          featured ? 'lg:col-span-7' : ''
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
            <span className="text-[#00BFFF]">{project.category}</span>
            <span className="text-[#D4AF37]">{project.status}</span>
          </div>

          <h3 className="mt-2.5 font-display text-2xl font-bold leading-snug text-[#F5F7FA]">
            {project.title}
          </h3>

          {/* Collapsible description & technologies */}
          {isExpanded && (
            <div id={panelId} className="mt-4 border-t border-[#F5F7FA]/10 pt-4">
              <p className="text-sm leading-relaxed text-[#A7B5CA]">
                {project.description}
              </p>

              <div className="mt-4 border-t border-[#F5F7FA]/10 pt-3 text-xs">
                <span className="font-semibold text-[#D4AF37]">Technologies</span>
                <p className="mt-1 text-xs leading-relaxed text-[#F5F7FA]/85">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F5F7FA]/10 pt-4">
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={panelId}
            onClick={() => setIsExpanded((prev) => !prev)}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#07152E] px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#FFB000] hover:bg-[#FFB000] hover:text-[#07152E] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000]"
          >
            <span>{isExpanded ? 'Hide Description' : 'Read Description'}</span>
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full bg-[#FFB000] px-4 py-2 text-sm font-bold text-[#07152E] transition-colors hover:bg-[#D4AF37] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000]"
            >
              <span>View Project</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
