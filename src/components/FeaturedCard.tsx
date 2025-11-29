'use client';

import { ScrollReveal } from './ScrollReveal';

interface FeaturedCardProps {
  title: string;
  description: string;
  ctaText: string;
  imageUrl: string;
}

export function FeaturedCard({ title, description, ctaText, imageUrl }: FeaturedCardProps) {
  return (
    <ScrollReveal>
      <section className="relative shrink-0 w-full">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="box-border flex flex-col gap-8 items-center justify-center px-16 py-12 relative w-full">
            <article className="bg-white max-w-[800px] min-w-[640px] relative rounded-2xl shrink-0 w-full">
              <div className="flex items-center overflow-clip relative rounded-[inherit] w-full">
                <div className="flex flex-row items-center self-stretch">
                  <div
                    aria-hidden="true"
                    className="h-full relative shrink-0 w-[160px]"
                    role="presentation"
                  >
                    <img
                      alt=""
                      className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
                      src={imageUrl}
                    />
                  </div>
                </div>
                {/* Content */}
                <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
                  <div className="flex flex-col justify-center size-full">
                    <div className="box-border flex flex-col gap-6 items-start justify-center not-italic p-6 relative w-full">
                      {/* Text */}
                      <div className="flex flex-col gap-2 items-start relative shrink-0 text-foreground w-full">
                        <div className="flex flex-col font-bold justify-center relative shrink-0 text-2xl tracking-tight w-full">
                          <h5 className="block leading-[1.45]">{title}</h5>
                        </div>
                        <div className="flex flex-col font-medium justify-center relative shrink-0 text-lg tracking-tight w-full">
                          <p className="leading-[1.45]">{description}</p>
                        </div>
                      </div>
                      {/* CTA */}
                      <div className="flex flex-col font-medium justify-center relative shrink-0 text-lg text-black tracking-tight w-full cursor-pointer hover:opacity-70 transition-opacity">
                        <p className="leading-[1.45]">{ctaText} →</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Border and shadow */}
              <div
                aria-hidden="true"
                className="absolute border border-black/10 inset-0 pointer-events-none rounded-2xl shadow-[0px_4px_8px_0px_rgba(0,0,0,0.02),0px_6px_12px_0px_rgba(0,0,0,0.03)]"
              />
            </article>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

export default FeaturedCard;
