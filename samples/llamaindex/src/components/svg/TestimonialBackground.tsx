import type { SVGProps } from "react";
const SvgTestimonialBackground = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width={465}
    height={440}
    viewBox="0 0 465 440"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    className="TestimonialBackground"
    {...props}
  >
    <g clipPath="url(#clip0_98_576)">
      <rect width={465} height={440} fill="#F5F5F5" />
      <g filter="url(#filter0_f_98_576)">
        <ellipse
          cx={384}
          cy={411.5}
          rx={358.5}
          ry={359.5}
          transform="rotate(-90 384 411.5)"
          fill="url(#paint0_linear_98_576)"
        />
      </g>
    </g>
    <defs>
      <filter
        id="filter0_f_98_576"
        x={-252.2}
        y={-223.7}
        width={1272.4}
        height={1270.4}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feGaussianBlur stdDeviation={138.35} result="effect1_foregroundBlur_98_576" />
      </filter>
      <linearGradient
        id="paint0_linear_98_576"
        x1={175.883}
        y1={20.7391}
        x2={199.733}
        y2={812.427}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#96E7F9" />
        <stop offset={0.3} stopColor="#92AEFF" />
        <stop offset={0.6} stopColor="#FFBFF8" />
        <stop offset={1} stopColor="#FF8705" />
      </linearGradient>
      <clipPath id="clip0_98_576">
        <rect width={465} height={440} fill="white" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgTestimonialBackground;
