import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function GitHubIcon({ className = 'w-3.5 h-3.5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function CtfTimeIcon({ className = 'w-3.5 h-3.5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <path d="M5 3v18" />
      <path d="M5 4h11l-2.5 4.5L16 13H5" fill="currentColor" fillOpacity="0.24" />
      <path d="M18.5 5.5v5M16 8h5" />
    </svg>
  );
}

export function OsuIcon({ className = 'w-3.5 h-3.5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.1" />
      <circle cx="12" cy="12" r="6.4" fill="currentColor" fillOpacity="0.18" />
      <circle cx="8.2" cy="12.2" r="1.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12.2 10.6c-.8 0-1.2.4-1.2.9 0 .9 2.1.6 2.1 1.6 0 .6-.5 1-1.3 1-.7 0-1.1-.2-1.4-.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M15.6 10.5v2.4c0 .7.4 1.1 1 1.1s1-.4 1-1.1v-2.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function RobloxIcon({ className = 'w-3.5 h-3.5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.75 2.4 21.6 6.65 17.35 22.5 1.5 18.25 5.75 2.4Zm4.65 7.45-.85 3.15 3.15.85.85-3.15-3.15-.85Z"
      />
    </svg>
  );
}

export function DiscordIcon({ className = 'w-3.5 h-3.5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.67 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13 12.3 12.3 0 0 1-1.87.89.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z" />
    </svg>
  );
}

export function SocialBrandIcon({
  id,
  className = 'w-3.5 h-3.5',
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case 'github':
      return <GitHubIcon className={className} />;
    case 'ctftime':
      return <CtfTimeIcon className={className} />;
    case 'osu':
      return <OsuIcon className={className} />;
    case 'roblox':
      return <RobloxIcon className={className} />;
    case 'discord':
      return <DiscordIcon className={className} />;
    default:
      return null;
  }
}
