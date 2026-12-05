import type { SVGProps } from "react";
const SvgHamburger = (props: SVGProps<SVGSVGElement>) => (
  <svg width={40} height={40} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M30 12L10 12" stroke="black" strokeWidth={2} strokeLinejoin="round" className="HamburgerButtonBar1" />
    <path d="M30 20L10 20" stroke="black" strokeWidth={2} strokeLinejoin="round" className="HamburgerButtonBar2" />
    <path d="M30 28L10 28" stroke="black" strokeWidth={2} strokeLinejoin="round" className="HamburgerButtonBar3" />
  </svg>
);
export default SvgHamburger;
