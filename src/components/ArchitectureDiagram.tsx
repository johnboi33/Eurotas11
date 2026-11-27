import {useState} from 'react';
import {AppWindow, ArrowRight, Database, Server, ShieldCheck} from 'lucide-react';
import {motion} from 'motion/react';

interface FlowNode {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  icon: typeof AppWindow;
}

const ARCHITECTURE_NODES: FlowNode[] = [
  {
    id: 'application',
    label: 'Application',
    sublabel: 'Lovable & Base44 UI',
    detail:
      'AI-built web applications and client workflows that need reliable backend wiring.',
    icon: AppWindow,
  },
  {
    id: 'authentication',
    label: 'Authentication',
    sublabel: 'Login & Google Sign-In',
    detail:
      'Supabase Auth setup, Google OAuth configuration, login, signup, and password resets.',
    icon: ShieldCheck,
  },
  {
    id: 'database',
    label: 'Database',
    sublabel: 'Supabase, SQL & RLS',
    detail:
      'Database connection, SQL queries, and Row Level Security access-control configuration.',
    icon: Database,
  },
  {
    id: 'backend',
    label: 'Backend',
    sublabel: 'Node.js, Express & Automation',
    detail:
      'TypeScript APIs, backend debugging, and n8n or Make operational integrations.',
    icon: Server,
  },
];

export function ArchitectureDiagram() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('database');
  const activeNode =
    ARCHITECTURE_NODES.find((node) => node.id === selectedNodeId) ??
    ARCHITECTURE_NODES[2];

  return (
    <section
      aria-labelledby="connectivity-heading"
      className="border-b border-[#D4AF37]/15 bg-[#07152E] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="rounded-2xl border border-[#D4AF37]/30 bg-[#0B2347] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#F5F7FA]/10 pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#00BFFF]">
                SYSTEM CONNECTIVITY
              </p>
              <h2
                id="connectivity-heading"
                className="mt-2 font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl"
              >
                How Applications Connect to Their Backend
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#A7B5CA] sm:text-sm">
              Select a layer below to inspect how Eurotas resolves connectivity, authentication,
              and database issues end to end.
            </p>
          </div>

          {/* 4-node architecture diagram */}
          <div className="mt-8 grid grid-cols-1 items-center gap-4 lg:grid-cols-7 lg:gap-0">
            {ARCHITECTURE_NODES.map((node, index) => {
              const IconComponent = node.icon;
              const isSelected = node.id === selectedNodeId;
              return (
                <div
                  key={node.id}
                  className={
                    index < ARCHITECTURE_NODES.length - 1
                      ? 'lg:col-span-2 flex flex-col lg:flex-row items-center'
                      : 'lg:col-span-1 flex flex-col items-center'
                  }
                >
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={isSelected}
                    className={`group flex w-full flex-col items-center rounded-xl border p-4 text-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] ${
                      isSelected
                        ? 'border-[#FFB000] bg-[#07152E] shadow-[0_0_24px_-8px_rgba(0,191,255,0.4)]'
                        : 'border-[#00BFFF]/25 bg-[#07152E]/65 hover:border-[#D4AF37]/70'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                        isSelected
                          ? 'border-[#FFB000] bg-[#FFB000]/15 text-[#FFB000]'
                          : 'border-[#00BFFF]/35 bg-[#0B2347] text-[#00BFFF]'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="mt-3 font-display text-base font-bold text-[#F5F7FA]">
                      {node.label}
                    </span>
                    <span className="mt-0.5 text-[11px] font-medium text-[#A7B5CA]">
                      {node.sublabel}
                    </span>
                  </button>

                  {/* Electric-blue data-flow connector */}
                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex h-7 w-full items-center justify-center lg:h-auto lg:w-14 lg:shrink-0"
                    >
                      {/* Desktop horizontal line */}
                      <svg
                        viewBox="0 0 60 20"
                        className="hidden lg:block h-5 w-full"
                        fill="none"
                      >
                        <line
                          x1="2"
                          y1="10"
                          x2="54"
                          y2="10"
                          stroke="#00BFFF"
                          strokeWidth="1.75"
                          className="animate-data-flow"
                        />
                        <path
                          d="M49 5 L56 10 L49 15"
                          stroke="#D4AF37"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {/* Mobile vertical connector */}
                      <svg
                        viewBox="0 0 20 28"
                        className="lg:hidden h-7 w-5"
                        fill="none"
                      >
                        <line
                          x1="10"
                          y1="2"
                          x2="10"
                          y2="24"
                          stroke="#00BFFF"
                          strokeWidth="1.75"
                          className="animate-data-flow"
                        />
                        <path
                          d="M6 20 L10 25 L14 20"
                          stroke="#D4AF37"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Interactive detail readout */}
          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#00BFFF]/25 bg-[#07152E] px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <ArrowRight className="h-4 w-4 shrink-0 text-[#00BFFF]" aria-hidden="true" />
              <p className="text-sm text-[#F5F7FA]">
                <span className="font-semibold text-[#FFB000]">{activeNode.label}: </span>
                <span className="text-[#A7B5CA]">{activeNode.detail}</span>
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#D4AF37] shrink-0">
              {activeNode.sublabel}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
