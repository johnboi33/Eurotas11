import {useState} from 'react';
import {Camera} from 'lucide-react';

interface PortraitSlotProps {
  imageUrl: string | null;
  alt: string;
  slotLabel: string;
  slotInstruction: string;
  aspectClass?: string;
  priority?: boolean;
}

export function PortraitSlot({
  imageUrl,
  alt,
  slotLabel,
  slotInstruction,
  aspectClass = 'aspect-[800/774]',
  priority = false,
}: PortraitSlotProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const showImage = Boolean(imageUrl) && !imageFailed;

  return (
    <div className="relative w-full">
      {/* Subtle architectural gold offset border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2.5 -right-2.5 inset-0 rounded-xl border border-[#D4AF37]/65"
      />

      <div
        className={`relative overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#F5F7FA] ${aspectClass}`}
      >
        {showImage ? (
          <img
            src={imageUrl ?? ''}
            alt={alt}
            width={800}
            height={774}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-[#0B2347] via-[#07152E] to-[#0B2347] text-[#F5F7FA]">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-4">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37]">
                {slotLabel}
              </span>
              <span className="font-display text-sm italic text-[#A7B5CA]">
                Eurotas
              </span>
            </div>

            <div className="my-auto flex flex-col items-center text-center py-8">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl border border-[#D4AF37]/60 bg-[#07152E] text-[#FFB000]">
                <Camera className="h-7 w-7 stroke-[1.5]" />
              </div>
              <p className="font-display text-xl font-semibold text-[#F5F7FA]">
                Personal Photograph Placeholder
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#A7B5CA]">
                {slotInstruction}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#D4AF37]/25 pt-4 text-xs text-[#A7B5CA]">
              <span>Founder &amp; Developer</span>
              <span className="font-semibold text-[#F5F7FA]">John · Eurotas</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
