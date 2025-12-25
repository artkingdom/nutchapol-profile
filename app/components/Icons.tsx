import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function IconSun(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
      <path
        d="M12 3v2m0 14v2M5 12H3m18 0h-2M6.8 6.8 5.4 5.4m12.2 12.2 1.4 1.4M17.2 6.8l1.4-1.4M5.4 18.6l1.4-1.4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M20.2 14.5A8.5 8.5 0 1 1 9.5 3.8 7 7 0 0 0 20.2 14.5Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconGlobe(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <path
        d="M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconCode(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="m8 7-4 5 4 5M16 7l4 5-4 5M13 4l-2 16"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconLayers(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="m12 3 9 5-9 5-9-5 9-5Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m21 12-9 5-9-5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m21 16-9 5-9-5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconSpark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="m12 3 2.1 5.2 5.4.4-4.1 3.6 1.3 5.3-4.7-2.8-4.7 2.8 1.3-5.3-4.1-3.6 5.4-.4L12 3Z"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconChat(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M6 18.5 3.5 21V5.5A2.5 2.5 0 0 1 6 3h12a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 18 17H6Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 8h8M8 12h5" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconDownload(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconShield(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M12 3 5 6v6c0 5 4.2 8.2 7 9 2.8-.8 7-4 7-9V6l-7-3Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
