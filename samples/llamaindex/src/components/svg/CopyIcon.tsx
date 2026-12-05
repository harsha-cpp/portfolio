import type { SVGProps } from "react";
const SvgCopyIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg width={20} height={21} viewBox="0 0 20 21" fill="none" className="CodeBlockCopyIcon" {...props}>
    <path
      d="M13.125 13.625H16.875V3.625H6.875V7.375"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.125 7.375H3.125V17.375H13.125V7.375Z"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default SvgCopyIcon;
