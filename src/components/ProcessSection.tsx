import {CheckCircle2, Search, Wrench} from 'lucide-react';
import {motion} from 'motion/react';
import {PROCESS_STEPS, ProcessStep} from '../data/portfolioData';

function StepIcon({iconName}: {iconName: ProcessStep['iconName']}) {
  switch (iconName) {
    case 'search':
      return <Search className="h-4 w-4" aria-hidden="true" />;
    case 'wrench':
      return <Wrench className="h-4 w-4" aria-hidden="true" />;
    case 'check-circle':
      return <CheckCircle2 className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[#D4AF37]/20 bg-[#07152E] py-16 sm:py-20 lg:py-24 text-[#F5F7FA]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF37]/20 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37]">
                MY PROCESS
              </p>
              <h2 className="mt-3 font-display text-balance text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
                A Practical Approach to Solving Technical Problems
              </h2>
            </div>
            <p className="text-sm text-[#A7B5CA]">
              Clear diagnosis, focused implementation, and verified delivery.
            </p>
          </div>

          {/* Horizontal timeline rail on desktop, vertical on mobile */}
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-5 left-0 right-0 h-px bg-[#00BFFF]/35"
            />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {PROCESS_STEPS.map((step) => (
                <div key={step.stepNumber} className="relative">
                  {/* Timeline node row */}
                  <div className="mb-5 flex items-center gap-3">
                    <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#0B2347] text-[#FFB000]">
                      <StepIcon iconName={step.iconName} />
                    </span>
                    <span className="tabular-nums font-display text-xl font-bold text-[#00BFFF]">
                      Step {step.stepNumber}
                    </span>
                  </div>

                  {/* Step card */}
                  <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0B2347] p-6 transition-colors duration-150 hover:border-[#D4AF37]/60">
                    <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A7B5CA]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
