import { IconName } from "@/types/site";

type IconProps = {
  name: IconName;
  className?: string;
};

const baseClass = "h-5 w-5";

export function Icon({ name, className = baseClass }: IconProps) {
  switch (name) {
    case "lotus":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4c2.4 2 3 4.2 3 6.2C15 14 12 16 12 16s-3-2-3-5.8C9 8.2 9.6 6 12 4Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M6 11c2.6.2 4.2 1.5 5.2 3.9M18 11c-2.6.2-4.2 1.5-5.2 3.9M4 16c2.2-.2 4.6.4 6.4 2M20 16c-2.2-.2-4.6.4-6.4 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "muscle":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 11c1.4-1 2-2.4 2-4V5m0 2h2c1.1 0 2 .9 2 2v1.5c0 1.4-1.1 2.5-2.5 2.5H9l-2 3h7.5A4.5 4.5 0 0 0 19 11.5V10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "stone":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 16c0 2.2 1.8 4 4 4h2c2.8 0 5-2.2 5-5 0-3.1-2.5-5-5.5-5H11a4 4 0 0 0-4 4v2Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="9" cy="8" r="2" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "foot":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9.8 5.5c1 .6 1.2 1.8 1.2 3V12c0 1.1.9 2 2 2h1c1.7 0 3 1.3 3 3v.5A2.5 2.5 0 0 1 14.5 20H11a4 4 0 0 1-4-4v-1.5c0-2.8.8-5.5 2.8-9Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="8" cy="5" r="1.2" fill="currentColor" />
        </svg>
      );
    case "cupping":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 6h8v3a4 4 0 0 1-8 0V6Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M6 17h12M9 17v1.5a3 3 0 0 0 6 0V17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "home":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m4 11 8-6 8 6v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "sparkle":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m12 4 1.4 3.6L17 9l-3.6 1.4L12 14l-1.4-3.6L7 9l3.6-1.4L12 4ZM6 15l.8 2.2L9 18l-2.2.8L6 21l-.8-2.2L3 18l2.2-.8L6 15Zm12 0 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case "therapist":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="7" r="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5.5 19a6.5 6.5 0 0 1 13 0M8 13l4 2 4-2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "shield":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3 5 6v5c0 4.3 2.4 7.8 7 10 4.6-2.2 7-5.7 7-10V6l-7-3Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "calendar":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8 3v4M16 3v4M4 10h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "message":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 18 4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8 9h8M8 13h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "check":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
          <path d="m8.5 12 2.4 2.4L15.5 10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "heart":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 20s-7-4.3-7-9.2C5 8 6.8 6 9.5 6c1.7 0 2.8.7 3.5 1.8C13.7 6.7 14.8 6 16.5 6 19.2 6 21 8 21 10.8 21 15.7 12 20 12 20Z" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "moon":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M19 14.5A8 8 0 1 1 9.5 5c-.2.8-.3 1.6-.3 2.4 0 4.4 3.6 8 8 8 .6 0 1.2 0 1.8-.2Z" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "waves":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 9c1.2 0 1.8.8 2.8.8S7.4 9 8.6 9c1.2 0 1.8.8 2.8.8s1.6-.8 2.8-.8c1.2 0 1.8.8 2.8.8s1.6-.8 2.8-.8M3 14c1.2 0 1.8.8 2.8.8s1.6-.8 2.8-.8c1.2 0 1.8.8 2.8.8s1.6-.8 2.8-.8c1.2 0 1.8.8 2.8.8s1.6-.8 2.8-.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "mapPin":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 21s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="11" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "clock":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "phone":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6.8 3h3l1 4-2 1.7a14.3 14.3 0 0 0 6.5 6.5L17 13l4 1v3A2 2 0 0 1 19 19C10.7 19 4 12.3 4 4a1 1 0 0 1 1-1h1.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}
