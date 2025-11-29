'use client';

import { motion } from 'motion/react';
import { svgPaths } from '@/lib/svg-paths';

function Logo() {
  return (
    <div className="h-[65px] relative shrink-0 w-[203px]">
      {/* Main logo group */}
      <div className="absolute bottom-0 left-0 right-[73.84%] top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 65">
          <g>
            <path d={svgPaths.p1b1ac900} fill="#0D0D0D" />
            <path d={svgPaths.p547ee80} fill="#0D0D0D" />
            <path d={svgPaths.p1ded3d00} fill="#0D0D0D" />
            <path d={svgPaths.p20618e00} fill="#0D0D0D" />
            <path d={svgPaths.p9e65000} fill="#0D0D0D" />
            <path d={svgPaths.p251e640} fill="#0D0D0D" />
            <path d={svgPaths.p1fe78e80} fill="#0D0D0D" />
            <path d={svgPaths.pc81b980} fill="#0D0D0D" />
            <path d={svgPaths.p27cebf00} fill="#0D0D0D" />
          </g>
        </svg>
      </div>
      {/* RIFFE text - top row */}
      <div className="absolute inset-[8.1%_57.86%_57.5%_30.75%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 23">
          <path d={svgPaths.p151f4040} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute inset-[8.53%_46.21%_57.99%_43.54%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 22">
          <path d={svgPaths.p248fbe00} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute inset-[8.53%_36.37%_57.99%_54.63%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 22">
          <path d={svgPaths.p3a5ecd30} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute inset-[8.53%_26%_57.99%_64.99%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 22">
          <path d={svgPaths.p3a5ecd30} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute inset-[8.53%_14.37%_57.99%_75.36%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 22">
          <path d={svgPaths.p3844f200} fill="#0D0D0D" />
        </svg>
      </div>
      {/* DESIGNERS text - bottom row */}
      <div className="absolute inset-[51.17%_60.01%_15.35%_30.98%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 22">
          <path d={svgPaths.p14e44e80} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute inset-[51.17%_56.51%_15.35%_41.12%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 22">
          <path d={svgPaths.p13a4e580} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute inset-[51.17%_44.72%_15.35%_45.01%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 22">
          <path d={svgPaths.pdc06100} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute inset-[50.75%_32.27%_14.85%_56.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 23">
          <path d={svgPaths.p33762900} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute inset-[51.17%_21.88%_15.35%_69.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 22">
          <path d={svgPaths.pddc4680} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute inset-[51.17%_10.27%_15.35%_79.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 22">
          <path d={svgPaths.p71c2e40} fill="#0D0D0D" />
        </svg>
      </div>
      <div className="absolute bottom-[14.85%] left-[90.09%] right-0 top-[50.68%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 23">
          <path d={svgPaths.p5f21800} fill="#0D0D0D" />
        </svg>
      </div>
    </div>
  );
}

function NavLink() {
  return (
    <nav className="box-border capitalize flex font-medium gap-10 items-center p-0 relative shrink-0 text-base text-black text-center text-nowrap tracking-tight">
      <div className="flex flex-col justify-center relative shrink-0 hover:opacity-70 transition-opacity cursor-pointer">
        <p className="leading-[1.45] text-nowrap whitespace-pre">About</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 hover:opacity-70 transition-opacity cursor-pointer">
        <p className="leading-[1.45] text-nowrap whitespace-pre">Contact</p>
      </div>
    </nav>
  );
}

export function Header() {
  return (
    <motion.header
      className="relative shrink-0 w-full"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex flex-row items-center size-full">
        <div className="box-border flex items-center justify-between px-16 py-6 relative w-full">
          <Logo />
          <NavLink />
        </div>
      </div>
    </motion.header>
  );
}

export default Header;
