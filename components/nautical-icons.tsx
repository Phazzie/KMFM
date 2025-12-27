"use client"

import type { SVGProps } from "react"

export function Anchor(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="5" r="3" />
      <line x1="12" y1="22" x2="12" y2="8" />
      <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
    </svg>
  )
}

export function Compass(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  )
}

export function Ship(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76" />
      <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
      <path d="M12 10v4" />
      <path d="M12 2v3" />
    </svg>
  )
}

export function Map(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" x2="9" y1="3" y2="18" />
      <line x1="15" x2="15" y1="6" y2="21" />
    </svg>
  )
}

export function Waves(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export function LifeBuoy(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" />
      <line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
      <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" />
      <line x1="14.83" y1="9.17" x2="18.36" y2="5.64" />
      <line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
    </svg>
  )
}

export function Sparkles(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  )
}

export function Shell(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14 11c.2 0 .4 0 .6-.1.5-.2.9-.8.9-1.4.1-.8-.4-1.5-1.2-1.5-.3 0-.6.1-.8.4-.2.2-.3.5-.3.8 0 .4.1.7.3 1 .2.5.3.8.5.8Z" />
      <path d="M18 12c.2 0 .4 0 .6-.1.5-.2.9-.8.9-1.4.1-.8-.4-1.5-1.2-1.5-.3 0-.6.1-.8.4-.2.2-.3.5-.3.8 0 .4.1.7.3 1 .2.5.3.8.5.8Z" />
      <path d="M11 9c.2 0 .4 0 .6-.1.5-.2.9-.8.9-1.4.1-.8-.4-1.5-1.2-1.5-.3 0-.6.1-.8.4-.2.2-.3.5-.3.8 0 .4.1.7.3 1 .2.5.3.8.5.8Z" />
      <path d="M11.7 14.4c-.5-.3-1-.4-1.4-.2-.3.1-.4.3-.5.6 0 .2 0 .5.2.7l.6.6c.2.2.6.3.9.3.4-.1.7-.4.7-.8.1-.5-.1-.9-.5-1.2Z" />
      <path d="M19.2 14.4c-.5-.3-1-.4-1.4-.2-.3.1-.4.3-.5.6 0 .2 0 .5.2.7l.6.6c.2.2.6.3.9.3.4-.1.7-.4.7-.8.1-.5-.1-.9-.5-1.2Z" />
      <path d="M16 15c-.2-.2-.4-.3-.6-.3-.2 0-.4.1-.6.3-.5.4-.5 1.2-.1 1.7.4.5 1.2.6 1.7.1l.3-.3c.3-.4.2-1.1-.7-1.5Z" />
      <path d="M8.5 10c-.2-.2-.4-.3-.6-.3-.2 0-.4.1-.6.3-.5.4-.5 1.2-.1 1.7.4.5 1.2.6 1.7.1l.3-.3c.3-.4.2-1.1-.7-1.5Z" />
      <path d="M15.2 11.6c-.2-.2-.4-.3-.6-.3-.2 0-.4.1-.6.3-.5.4-.5 1.2-.1 1.7.4.5 1.2.6 1.7.1l.3-.3c.3-.4.2-1.1-.7-1.5Z" />
      <path d="M12 8c-.2-.2-.4-.3-.6-.3-.2 0-.4.1-.6.3-.5.4-.5 1.2-.1 1.7.4.5 1.2.6 1.7.1l.3-.3c.3-.4.2-1.1-.7-1.5Z" />
      <path d="M13 12c-.2-.2-.4-.3-.6-.3-.2 0-.4.1-.6.3-.5.4-.5 1.2-.1 1.7.4.5 1.2.6 1.7.1l.3-.3c.3-.4.2-1.1-.7-1.5Z" />
      <path d="M11 6c-.2-.2-.4-.3-.6-.3-.2 0-.4.1-.6.3-.5.4-.5 1.2-.1 1.7.4.5 1.2.6 1.7.1l.3-.3c.3-.4.2-1.1-.7-1.5Z" />
      <path d="M8 13c-.2-.2-.4-.3-.6-.3-.2 0-.4.1-.6.3-.5.4-.5 1.2-.1 1.7.4.5 1.2.6 1.7.1l.3-.3c.3-.4.2-1.1-.7-1.5Z" />
      <path d="M18 10c-.2-.2-.4-.3-.6-.3-.2 0-.4.1-.6.3-.5.4-.5 1.2-.1 1.7.4.5 1.2.6 1.7.1l.3-.3c.3-.4.2-1.1-.7-1.5Z" />
      <path d="M21 16c-1.9 0-3.2-1.3-4-2-1.5-1.3-2.8-2-5-2-3.4 0-5 2-5 2 0-3.9 3.1-7 7-7s7 3.1 7 7Z" />
      <path d="M21 16c-1.9 0-3.2-1.3-4-2-1.5-1.3-2.8-2-5-2-3.4 0-5 2-5 2" />
      <path d="M12 16c-3.3 0-4.9 2-4.9 2C7.1 14.1 9.3 12 12 12c.7 0 1.3.1 1.9.3" />
    </svg>
  )
}

export function Whale(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 12h-5.6" />
      <path d="M15 9v6" />
      <path d="M2 11c0 1.1.9 2 2 2 1.4 0 2-.8 2-2 0-1.4-.9-2-2-2-1.4 0-2 .8-2 2Z" />
      <path d="M2 15c3.6 0 8 1 10 2 1.9 1 5 1 6 0" />
      <path d="M2 9c3.6 0 8-1 10-2 1.9-1 5-1 6 0" />
      <path d="M22 12c0 4.4-4.5 8-10 8s-10-3.6-10-8 4.5-8 10-8 10 3.6 10 8Z" />
    </svg>
  )
}

export function Sailboat(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z" />
      <path d="M21 18c0-5-4-12-4-12s-4 7-4 12" />
      <path d="M11 18c0-5-4-12-4-12S3 13 3 18" />
      <path d="M12 2v16" />
    </svg>
  )
}

export function Send(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}

export function Lighthouse(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="M20 12h2" />
      <path d="m19.07 4.93-1.41 1.41" />
      <path d="M15.947 12.65a4 4 0 0 0-7.894 0" />
      <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0" />
      <path d="M12 12v8" />
    </svg>
  )
}

export function Seashore(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 15a1 1 0 0 0 2 0" />
      <path d="M11 15a1 1 0 0 0 2 0" />
      <path d="M18 15a1 1 0 0 0 2 0" />
      <path d="M6 15a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1" />
      <path d="M13 15a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1" />
      <path d="M9 12a1 1 0 0 0 2 0" />
      <path d="M16 12a1 1 0 0 0 2 0" />
      <path d="M11 12a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1" />
      <path d="M12 9a1 1 0 0 0 2 0" />
      <path d="M14 9a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1" />
      <path d="M17 6a1 1 0 0 0 2 0" />
      <path d="M2 18h20" />
    </svg>
  )
}

export function Palmtree(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4" />
      <path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3" />
      <path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35z" />
      <path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14" />
    </svg>
  )
}
