import {ArrowDown} from 'lucide-react';

export function InquiryInviteSection() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      aria-labelledby="solve-problem-heading"
      className="border-b border-[#D4AF37]/20 bg-[#0B2347]/55 py-14 sm:py-16 text-[#F5F7FA]"
    >
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <div className="mx-auto mb-5 h-px w-16 bg-[#D4AF37]" aria-hidden="true" />
        <h2
          id="solve-problem-heading"
          className="font-display text-balance text-2xl font-bold text-[#F5F7FA] sm:text-3xl"
        >
          Let&apos;s Solve Your Technical Problem
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A7B5CA]">
          If you are a developer, SaaS founder, or agricultural commodity business facing a
          database, authentication, or workflow integration bottleneck, share the details of what
          you are building and where things are stuck.
        </p>
        <div className="mt-6">
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 text-sm font-semibold text-[#FFB000] underline decoration-[#D4AF37] decoration-2 underline-offset-4 transition-colors hover:text-[#00BFFF]"
          >
            <span>Describe Your Project Requirements</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
