import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function MastheadShape(props: P) {
  return (
    <svg className="w-full max-w-[192px] md:hidden xl:block" viewBox="0 0 192 192" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}><g clipPath="url(#clip0_3779_7784)"><rect width="96" height="96" transform="translate(0 96)" fill="#F5F6FF" /><path d="M103.626 144.057H103.625L77.372 192.227H20.274L-7.627 144.057H-7.625L18.628 95.8857H75.725L103.626 144.057ZM26.056 122.238V166.077H69.895V122.238H26.056Z" fill="#E3E8F3" /></g><g clipPath="url(#clip1_3779_7784)"><rect width="96" height="96" transform="translate(96)" fill="#F5F6FF" /><path d="M144 72L120 95.999L96 72L120 48L144 72ZM192.001 72L168.001 95.999L144.001 72L168.001 48L192.001 72ZM144 24L120 47.999L96 24L120 0L144 24ZM192.001 24L168.001 47.999L144.001 24L168.001 0L192.001 24Z" fill="#E3E8F3" /></g><g clipPath="url(#clip2_3779_7784)"><rect width="96" height="96" transform="translate(96 96)" fill="#E3E8F3" /><path d="M164.788 192.2764C164.647 180.8065 155.333 171.5518 143.861 171.5518C132.39 171.5519 123.076 180.8065 122.936 192.2764L95.7227 192.2764C95.7229 166.8287 115.361 145.9816 140.269 144.1387C115.36 142.2957 95.7227 121.4478 95.7227 96L122.936 96C123.078 107.4684 132.391 116.7215 143.861 116.7217C155.332 116.7217 164.646 107.4685 164.788 96L192 96C192 121.4478 172.362 142.2958 147.454 144.1387C172.362 145.9815 192 166.8287 192 192.2764L164.788 192.2764Z" fill="#F5F6FF" /></g><defs><clipPath id="clip0_3779_7784"><rect width="96" height="96" fill="white" transform="translate(0 96)" /></clipPath><clipPath id="clip1_3779_7784"><rect width="96" height="96" fill="white" transform="translate(96)" /></clipPath><clipPath id="clip2_3779_7784"><rect width="96" height="96" fill="white" transform="translate(96 96)" /></clipPath></defs></svg>
  );
}

export function ChangeStageIcon(props: P) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" {...props}><path fill="currentColor" d="M32 32H0l16-16zm0-16H0L16 0z" /></svg>
  );
}

export function AccessStageIcon(props: P) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" {...props}><path fill="currentColor" d="m8 16 8-8-8-8-8 8zM24 16l8-8-8-8-8 8zM8 32l8-8-8-8-8 8zM24 32l8-8-8-8-8 8z" /></svg>
  );
}

export function SearchIcon(props: P) {
  return (
    <svg width="20" height="20" fill="none" aria-hidden="true" viewBox="0 0 20 20" {...props}><path stroke="#2D3535" d="M8.75 15a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5ZM13.168 13.17l4.33 4.33" /></svg>
  );
}

export function ArrowTinyIcon(props: P) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="9" viewBox="0 0 9 9" fill="none" className="arrow-single shrink-0" {...props}><path d="M0.424168 7.75913L7.58362 0.599673M7.58362 0.599673H1.21966M7.58362 0.599673V6.96363" stroke="#0B110F" strokeWidth="1.2" /></svg>
  );
}

export function CheckIcon(props: P) {
  return (
    <svg className="size-5" viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}><path d="M16 6L8 14L4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}
