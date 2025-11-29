'use client';

import { ScrollReveal } from './ScrollReveal';

export type CardVariant = 'default' | 'small' | 'wide' | 'full';

interface CardProps {
  title: string;
  description: string;
  imageUrl: string;
  variant?: CardVariant;
  delay?: number;
}

const variantStyles: Record<CardVariant, {
  container: string;
  image: string;
  gap: string;
}> = {
  default: {
    container: 'basis-0 grow max-w-[388px] min-w-[336px]',
    image: 'aspect-[362.667/483]',
    gap: 'gap-8',
  },
  small: {
    container: 'basis-0 grow max-w-[388px] min-w-[336px]',
    image: 'h-[348px]',
    gap: 'gap-6',
  },
  wide: {
    container: 'basis-0 grow min-w-[516px]',
    image: 'h-[348px]',
    gap: 'gap-6',
  },
  full: {
    container: 'basis-0 grow min-w-[1072px]',
    image: 'h-[348px]',
    gap: 'gap-6',
  },
};

export function Card({ title, description, imageUrl, variant = 'default', delay = 0 }: CardProps) {
  const styles = variantStyles[variant];

  return (
    <ScrollReveal delay={delay}>
      <li className={`box-border flex flex-col items-start p-0 relative rounded-lg shrink-0 overflow-clip ${styles.container} ${styles.gap}`}>
        <div
          aria-hidden="true"
          className={`relative rounded-2xl shrink-0 w-full ${styles.image}`}
          role="presentation"
        >
          <img
            alt=""
            className="absolute inset-0 max-w-none object-center object-cover pointer-events-none rounded-2xl size-full"
            src={imageUrl}
          />
        </div>
        <div className="flex flex-col gap-2 items-start not-italic relative shrink-0 text-foreground w-full">
          <div className="flex flex-col font-semibold justify-center relative shrink-0 text-2xl tracking-tight w-full">
            <h5 className="block leading-[1.2]">{title}</h5>
          </div>
          <div className={`flex flex-col font-medium justify-center relative shrink-0 text-lg tracking-tight w-full ${variant === 'full' ? 'pr-80' : ''}`}>
            <p className="leading-[1.45]">{description}</p>
          </div>
        </div>
      </li>
    </ScrollReveal>
  );
}

export default Card;
