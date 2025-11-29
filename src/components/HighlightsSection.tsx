'use client';

import { Card, CardVariant } from './Card';

interface Highlight {
  title: string;
  description: string;
  imageUrl: string;
  variant: CardVariant;
}

interface HighlightsSectionProps {
  highlights: Highlight[];
}

export function HighlightsSection({ highlights }: HighlightsSectionProps) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <ul className="box-border flex flex-wrap gap-8 items-start px-16 py-[120px] relative w-full">
          {highlights.map((highlight, index) => (
            <Card
              key={index}
              title={highlight.title}
              description={highlight.description}
              imageUrl={highlight.imageUrl}
              variant={highlight.variant}
              delay={index * 0.1}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default HighlightsSection;
