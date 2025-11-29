'use client';

import { Card } from './Card';

interface Feature {
  title: string;
  description: string;
  imageUrl: string;
}

interface FeaturesGridProps {
  features: Feature[];
}

export function FeaturesGrid({ features }: FeaturesGridProps) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row justify-center size-full">
        <ul className="box-border flex gap-8 items-start justify-center px-16 py-[120px] relative w-full">
          {features.map((feature, index) => (
            <Card
              key={index}
              title={feature.title}
              description={feature.description}
              imageUrl={feature.imageUrl}
              variant="default"
              delay={index * 0.1}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default FeaturesGrid;
