'use client';

import { ScrollReveal } from './ScrollReveal';
import { Button } from './Button';

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  imageUrl: string;
}

export function HeroSection({
  headline,
  subheadline,
  primaryButtonText,
  secondaryButtonText,
  imageUrl,
}: HeroSectionProps) {
  return (
    <ScrollReveal delay={0.2}>
      <section className="relative shrink-0 w-full">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="box-border flex gap-16 items-center justify-center px-16 py-0 relative w-full">
            {/* Content */}
            <div className="basis-0 box-border flex flex-col gap-8 grow items-start justify-end min-h-px min-w-px px-0 py-10 relative shrink-0">
              {/* Text */}
              <div className="flex flex-col gap-6 items-start justify-center relative shrink-0 w-full">
                <div className="flex min-w-full relative shrink-0 w-min">
                  <div className="flex flex-col font-bold justify-center not-italic relative text-foreground text-[56px] tracking-tight w-full">
                    <h2 className="block leading-[1.1]">{headline}</h2>
                  </div>
                </div>
                <div className="flex flex-col font-medium justify-center not-italic relative shrink-0 text-foreground text-2xl tracking-tight w-[360px]">
                  <p className="leading-[1.45]">{subheadline}</p>
                </div>
              </div>
              {/* Button Group */}
              <div className="flex flex-wrap gap-4 items-center relative shrink-0 w-full">
                <Button variant="primary">{primaryButtonText}</Button>
                <Button variant="secondary">{secondaryButtonText}</Button>
              </div>
            </div>
            {/* Image Container */}
            <div className="box-border flex flex-col gap-2 h-[636px] items-center justify-center px-0 py-16 relative shrink-0 w-[594px]">
              <div
                aria-hidden="true"
                className="aspect-[594/508] relative shrink-0 w-full"
                role="presentation"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
                  src={imageUrl}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

export default HeroSection;
