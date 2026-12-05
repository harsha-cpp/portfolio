/** Static asset helpers. Images live under /public/assets, video + lottie under /public/animations. */
export const asset = (file: string) => `/assets/${file}`;
export const anim = (file: string) => `/animations/${file}`;

export const EXTERNAL = {
  cloud: "https://harsha16x.dev/#interfaces",
  cloudEu: "https://harsha16x.dev/#interfaces",
  signup: "https://harsha16x.dev/#interfaces",
  signupEu: "https://harsha16x.dev/#interfaces",
  docs: "https://harsha16x.dev/#interfaces",
  github: "https://github.com/harsha-cpp",
  discord: "https://discord.com/invite/eN6D2HQ4aX",
  twitter: "https://github.com/harsha-cpp",
  linkedin: "https://www.linkedin.com/in/sri-harsha-tummalapalli/",
  youtube: "https://www.linkedin.com/in/sri-harsha-tummalapalli/",
  trust: "https://harsha16x.dev/#interfaces",
} as const;
