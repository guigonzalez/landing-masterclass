'use client';

import { ScrollReveal } from './ScrollReveal';
import { svgPaths } from '@/lib/svg-paths';

interface FooterLink {
  label: string;
  href?: string;
}

interface FooterProps {
  companyName: string;
  links: FooterLink[];
}

function InstagramIcon() {
  return (
    <button className="block relative shrink-0 size-6 hover:opacity-70 transition-opacity">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_instagram)">
          <path d={svgPaths.p3c382d72} fill="black" fillOpacity="0.45" />
        </g>
        <defs>
          <clipPath id="clip0_instagram">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </button>
  );
}

function LinkedInIcon() {
  return (
    <button className="block relative shrink-0 size-6 hover:opacity-70 transition-opacity">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_linkedin)">
          <g>
            <path clipRule="evenodd" d={svgPaths.p1fcf5070} fill="black" fillOpacity="0.45" fillRule="evenodd" />
            <path d={svgPaths.pe7ea00} fill="white" />
            <path d={svgPaths.p1ab31680} fill="white" />
            <path d={svgPaths.p28c6df0} fill="white" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_linkedin">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </button>
  );
}

function XIcon() {
  return (
    <button className="block relative shrink-0 size-6 hover:opacity-70 transition-opacity">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.pdaf0200} fill="black" fillOpacity="0.45" />
        </g>
      </svg>
    </button>
  );
}

export function Footer({ companyName, links }: FooterProps) {
  return (
    <ScrollReveal className="w-full">
      <footer className="border-t border-black/10 box-border flex items-center justify-between p-16 w-full">
        {/* Left side - Company and links */}
        <div className="flex gap-8 items-center">
          {/* Company */}
          <div className="font-semibold text-xl text-black tracking-tight">
            <p className="leading-[1.45]">{companyName}</p>
          </div>
          {/* Nav Links */}
          <nav className="flex font-medium gap-8 items-center text-base text-black/55 tracking-tight">
            {links.map((link, index) => (
              <div key={index} className="hover:text-black transition-colors cursor-pointer">
                <p className="leading-[1.45]">{link.label}</p>
              </div>
            ))}
          </nav>
        </div>
        {/* Right side - Social links */}
        <nav className="flex gap-6 items-center">
          <InstagramIcon />
          <LinkedInIcon />
          <XIcon />
        </nav>
      </footer>
    </ScrollReveal>
  );
}

export default Footer;
