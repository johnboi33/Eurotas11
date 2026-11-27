import {RefObject} from 'react';
import {ArrowRight, Mail, MapPin, Phone} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {ServiceOption} from '../data/portfolioData';
import {ContactForm} from './ContactForm';

interface ContactSectionProps {
  selectedService: ServiceOption | '';
  onServiceChange: (service: ServiceOption | '') => void;
  fullNameInputRef: RefObject<HTMLInputElement | null>;
}

export function ContactSection({
  selectedService,
  onServiceChange,
  fullNameInputRef,
}: ContactSectionProps) {
  const handleFocusForm = () => {
    fullNameInputRef.current?.focus();
    fullNameInputRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
  };

  const hasConfiguredContactInfo = Boolean(
    siteConfig.contact.email || siteConfig.contact.phone || siteConfig.contact.location,
  );

  return (
    <section id="contact" className="bg-[#07152E] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#0B2347] p-6 sm:p-10 lg:p-14 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]">
          {/* Subtle architectural wave decoration */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 500"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
            preserveAspectRatio="none"
          >
            <path
              d="M-80 420 C 220 280, 480 460, 760 220 C 960 50, 1120 120, 1280 40"
              stroke="#00BFFF"
              strokeWidth="1.5"
              strokeOpacity="0.28"
            />
            <path
              d="M-40 460 C 260 320, 520 490, 820 260 C 1020 110, 1140 160, 1280 90"
              stroke="#D4AF37"
              strokeWidth="1.5"
              strokeOpacity="0.55"
            />
          </svg>

          <div className="relative grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Contact invitation & configurable details */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#00BFFF]">
                LET&apos;S WORK TOGETHER
              </p>
              <h2 className="mt-3 font-display text-balance text-3xl font-bold leading-tight text-[#F5F7FA] sm:text-4xl">
                Have a Technical Problem or Project in Mind?
              </h2>

              <div className="my-6 h-px w-16 bg-[#D4AF37]" aria-hidden="true" />

              <p className="text-base leading-relaxed text-[#A7B5CA]">
                Whether you&apos;re troubleshooting a Supabase integration, fixing authentication in
                an AI-built application, developing a SaaS MVP, or automating a commodity operations
                workflow, let&apos;s discuss what you need.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={handleFocusForm}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#FFB000] px-6 py-3 text-sm font-bold text-[#07152E] transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2347]"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {hasConfiguredContactInfo ? (
                <div className="mt-10 space-y-3 border-t border-[#F5F7FA]/15 pt-6 text-sm text-[#F5F7FA]">
                  {siteConfig.contact.email && (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="flex items-center gap-3 transition-colors hover:text-[#00BFFF]"
                    >
                      <Mail className="h-4 w-4 text-[#FFB000]" aria-hidden="true" />
                      <span>{siteConfig.contact.email}</span>
                    </a>
                  )}
                  {siteConfig.contact.phone && (
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="flex items-center gap-3 transition-colors hover:text-[#00BFFF]"
                    >
                      <Phone className="h-4 w-4 text-[#FFB000]" aria-hidden="true" />
                      <span>{siteConfig.contact.phone}</span>
                    </a>
                  )}
                  {siteConfig.contact.location && (
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-[#FFB000]" aria-hidden="true" />
                      <span>{siteConfig.contact.location}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-10 border-t border-[#F5F7FA]/15 pt-6 text-xs leading-relaxed text-[#A7B5CA]">
                  Direct email, phone, and social links can be configured in{' '}
                  <code className="rounded border border-[#D4AF37]/25 bg-[#07152E] px-1.5 py-0.5 font-mono text-[11px] text-[#FFB000]">
                    src/config/siteConfig.ts
                  </code>{' '}
                  prior to deployment.
                </div>
              )}
            </div>

            {/* Right column: Functional Inquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm
                selectedService={selectedService}
                onServiceChange={onServiceChange}
                fullNameInputRef={fullNameInputRef}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
