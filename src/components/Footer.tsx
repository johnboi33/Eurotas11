import {useState} from 'react';
import {siteConfig} from '../config/siteConfig';
import {NAV_LINKS} from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [markFailed, setMarkFailed] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#07152E] text-[#F5F7FA]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Brand block */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              {!markFailed && (
                <img
                  src={siteConfig.images.brandMark}
                  alt=""
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setMarkFailed(true)}
                  className="h-9 w-auto shrink-0 object-contain"
                />
              )}
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-[#F5F7FA]">
                  {siteConfig.brandName}
                </p>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37]">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A7B5CA]">
              Practical technical solutions for AI-built applications, SaaS products, and
              agricultural commodity operations.
            </p>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-6 md:flex md:flex-col md:items-end">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#A7B5CA]"
            >
              {NAV_LINKS.map((link, index) => (
                <span key={link.href} className="inline-flex items-center gap-5">
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="whitespace-nowrap transition-colors hover:text-[#FFB000]"
                  >
                    {link.label}
                  </a>
                  {index < NAV_LINKS.length - 1 && (
                    <span className="text-[#D4AF37]/40" aria-hidden="true">
                      |
                    </span>
                  )}
                </span>
              ))}
            </nav>

            {siteConfig.socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#F5F7FA]">
                {siteConfig.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#D4AF37]/80 underline-offset-4 transition-colors hover:text-[#FFB000]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#F5F7FA]/10 pt-6 text-xs text-[#A7B5CA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Founded by {siteConfig.founderName}</p>
        </div>
      </div>
    </footer>
  );
}
