export function TechLogo({ name }: { name: string }) {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (normalized.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 rounded-xs" fill="none">
        <rect width="24" height="24" rx="3" fill="#3178C6" />
        <path
          d="M11.7 10.4v1.8H9.6v6.8H7.5v-6.8H5.4v-1.8h6.3zm6.6 2.7c-.3-.5-.7-.8-1.3-1.1-.6-.3-1.2-.5-1.9-.8-.5-.2-.9-.4-1.2-.6-.2-.2-.3-.5-.3-.8 0-.3.1-.6.4-.8.3-.2.7-.3 1.2-.3.5 0 .9.1 1.2.3.3.2.5.5.6.9l1.9-.9c-.3-.7-.8-1.2-1.4-1.6-.7-.4-1.5-.6-2.4-.6-.9 0-1.7.2-2.3.6-.6.4-1 .9-1.3 1.5-.3.6-.4 1.2-.4 1.9 0 .8.2 1.4.6 2 .4.5 1 .9 1.7 1.2.5.2 1 .4 1.5.6.5.2.9.4 1.2.6.3.2.4.5.4.9 0 .4-.2.7-.5.9-.3.2-.8.4-1.4.4-.7 0-1.3-.2-1.7-.5-.4-.4-.7-.9-.8-1.5l-2 .8c.3 1 .9 1.8 1.7 2.3.8.5 1.8.8 3 .8 1.1 0 2-.2 2.7-.7.7-.5 1.2-1.1 1.5-1.8.3-.7.5-1.5.5-2.3 0-.9-.2-1.6-.6-2.2z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (normalized.includes("javascript")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 rounded-xs" fill="none">
        <rect width="24" height="24" rx="3" fill="#F7DF1E" />
        <path
          d="M6.8 17.5c0 1.2.7 1.9 2 1.9 1 0 1.6-.5 1.9-1.1l-1.1-.7c-.2.4-.4.6-.8.6-.5 0-.7-.3-.7-.9V12H6.8v5.5zm6.5-1.6c.4.7 1 1.2 1.9 1.2.8 0 1.4-.4 1.4-1 0-.7-.5-.9-1.5-1.3-1.3-.5-2.2-1.1-2.2-2.3 0-1.2.9-2.1 2.3-2.1 1 0 1.7.4 2.2 1.2l-1.1.7c-.3-.5-.6-.7-1.1-.7-.5 0-.9.3-.9.7 0 .5.4.7 1.3 1.1 1.4.5 2.4 1.1 2.4 2.5 0 1.4-1.1 2.3-2.6 2.3-1.4 0-2.3-.7-2.7-1.7l1.4-.7z"
          fill="#000000"
        />
      </svg>
    );
  }

  if (normalized.includes("react")) {
    return (
      <svg viewBox="-11.5 -10.23 23 20.46" className="h-4 w-4 shrink-0">
        <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    );
  }

  if (normalized.includes("next")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.836 17.514l-6.852-9.155h1.996l4.856 6.559v-6.56h1.642v9.156h-1.642zm-8.836-9.155v9.156H7.358V8.359H9z" />
      </svg>
    );
  }

  if (normalized.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <path
          d="M11.9 2c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H5.8S2 6.1 2 10.5s3.3 4.3 3.3 4.3h2v-2.8s-.1-3.3 3.2-3.3h5.5s3.1.1 3.1-3.1-2.9-3.6-5.2-3.6zm-2.4 1.3c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h6.2s3.8.4 3.8-4-3.3-4.3-3.3-4.3h-2v2.8s.1 3.3-3.2 3.3H8s-3.1-.1-3.1 3.1 2.9 3.6 5.2 3.6zm2.4-1.3c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  if (normalized.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#5FA04E">
        <path d="M12 2l10 5.8v11.5L12 25l-10-5.7V7.8L12 2zm0 2.3L4 8.9v9.3l8 4.6 8-4.6V8.9l-8-4.6z" />
      </svg>
    );
  }

  if (normalized.includes("fastapi")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <circle cx="12" cy="12" r="11" fill="#05998B" />
        <path d="M13 3l-6 10h5l-2 8 8-11h-5l2-7z" fill="#FFFFFF" />
      </svg>
    );
  }

  if (normalized.includes("express")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
        <path d="M6 8h3v1.5H7.5V11h2v1.5h-2v1.5H9V16H6V8zm5 0h1.8l1.6 4 1.6-4H18l-2.4 5.2L18 16h-1.8l-1.7-4-1.7 4H11l2.4-4.8L11 8zm8 0h1.8v8H19V8z" />
      </svg>
    );
  }

  if (normalized.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#06B6D4">
        <path d="M12 6c-2.7 0-4.4 1.3-5.2 4 .8-1.3 1.9-1.9 3.2-1.6 1 .2 1.7.9 2.5 1.7 1.3 1.3 2.7 2.9 6.2 2.9 2.7 0 4.4-1.3 5.2-4-.8 1.3-1.9 1.9-3.2 1.6-1-.2-1.7-.9-2.5-1.7C16.9 7.6 15.5 6 12 6zm-7 6c-2.7 0-4.4 1.3-5.2 4 .8-1.3 1.9-1.9 3.2-1.6 1 .2 1.7.9 2.5 1.7 1.3 1.3 2.7 2.9 6.2 2.9 2.7 0 4.4-1.3 5.2-4-.8 1.3-1.9 1.9-3.2 1.6-1-.2-1.7-.9-2.5-1.7C9.9 13.6 8.5 12 5 12z" />
      </svg>
    );
  }

  if (normalized.includes("postgres")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#4169E1">
        <path d="M12 2C6.5 2 2 6.5 2 12c0 3.9 2.2 7.2 5.5 8.9V19c-.8-.3-1.5-.7-2-1.3.8-.4 1.8-.6 2.8-.5-.2-.7-.3-1.5-.3-2.2 0-3.9 3.1-7 7-7s7 3.1 7 7c0 .8-.1 1.5-.3 2.2 1-.1 2 .1 2.8.5-.5.6-1.2 1-2 1.3v1.9c3.3-1.7 5.5-5 5.5-8.9 0-5.5-4.5-10-10-10z" />
      </svg>
    );
  }

  if (normalized.includes("mongo")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#47A248">
        <path d="M12 1.5s-6 5.8-6 11.2c0 4.2 3.1 7.8 6 9.3 2.9-1.5 6-5.1 6-9.3C18 7.3 12 1.5 12 1.5zm.3 17.5v-6.9h-.6v6.9c-2.3-1.1-4.2-3.8-4.2-6.8 0-3.6 3.6-7.8 4.5-8.8.9 1 4.5 5.2 4.5 8.8 0 3-1.9 5.7-4.2 6.8z" />
      </svg>
    );
  }

  if (normalized.includes("redis")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#DC382D">
        <path d="M2.5 7.5L12 3l9.5 4.5L12 12 2.5 7.5zm0 5L12 17l9.5-4.5v3L12 20l-9.5-4.5v-3zm0 4L12 21l9.5-4.5v2L12 23l-9.5-4.5v-2z" />
      </svg>
    );
  }

  if (normalized.includes("mysql")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#4479A1">
        <path d="M12 3C6.5 3 2 7.5 2 13s4.5 10 10 10 10-4.5 10-10S17.5 3 12 3zm4.5 13.5c-1.3.8-2.9 1-4.5.6-1.5-.4-2.8-1.5-3.5-3 .8.3 1.7.4 2.5.3-1-.9-1.5-2.2-1.3-3.5.7.5 1.5.8 2.3.8-.8-1.1-1-2.6-.4-3.8 1.1 1.6 2.9 2.6 4.9 2.7-.1-.4-.1-.9 0-1.3.4-1.5 1.9-2.5 3.5-2.1.8.2 1.5.7 2 1.3-.2 0-.4 0-.6.1.7.5 1.2 1.2 1.3 2 .2 1.5-.7 2.9-2.1 3.5-.8.3-1.6.4-2.4.4.2.4.5.8.9 1.1 1.2.9 2.8.9 4.1.3-.7 1-1.8 1.7-3 1.9z" />
      </svg>
    );
  }

  if (normalized.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#2496ED">
        <path d="M13.8 6.6h2.2v2h-2.2v-2zm-2.8 0h2.2v2H11v-2zm-2.8 0h2.2v2H8.2v-2zm-2.8 0h2.2v2H5.4v-2zm8.4 2.6h2.2v2h-2.2v-2zm-2.8 0h2.2v2H11v-2zm-2.8 0h2.2v2H8.2v-2zm-2.8 0h2.2v2H5.4v-2zm-2.8 0H5v2H2.6v-2zm18.8 4.2c-.4-.3-1.4-.4-2.1-.2-.2-.6-.7-1.1-1.3-1.3l-.7-.3-.4.6c-.6 1-1.7 1.6-2.9 1.6H2.5c-.3 1.5 0 3.2.9 4.5 1.4 1.9 3.7 3 6.1 3 4.8 0 8.9-3.2 10.1-7.8.8.1 1.6-.1 2.2-.4.4-.2.8-.5 1-.9l.2-.5-.4-.3z" />
      </svg>
    );
  }

  if (normalized.includes("aws")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#FF9900">
        <path d="M7.7 10.4c0-.7.4-1.2 1.1-1.2.5 0 .9.2 1.1.5v1.9c-.3.2-.7.3-1.1.3-.7 0-1.1-.6-1.1-1.5zm1.1-2.9c-1.7 0-2.8 1.2-2.8 2.9 0 1.8 1.1 3.1 2.8 3.1.8 0 1.5-.3 2-.9v.7h1.6V7.6h-1.6v.8c-.5-.6-1.2-.9-2-.9zm4.8 5.8h1.7l1.2-4.8 1.2 4.8h1.7l1.9-6.9h-1.6l-1.1 4.7-1.2-4.7h-1.6l-1.2 4.7-1.1-4.7h-1.7l1.8 6.9zm-9.3 5.3c5.3 2.5 11.5 2.5 16.8 0 .5-.2.9.2.6.6-4.9 3.2-11.4 3.2-16.3 0-.4-.3-.1-.8.4-.6zm17.6-.4c-.5-.4-1.5-.2-2.2 0-.2.1-.3-.1-.1-.3 1-1.1 2.3-1 2.7-.9.5.1.7.9.3 1.5-.2.2-.5.1-.7-.3z" />
      </svg>
    );
  }

  if (normalized.includes("redux")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#764ABC">
        <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 .7.2 1.4.5 2C5.6 9 3.5 10.3 2.5 12c1 1.7 3.1 3 5.5 3.5-.3.6-.5 1.3-.5 2a4.5 4.5 0 0 0 9 0c0-.7-.2-1.4-.5-2 2.4-.5 4.5-1.8 5.5-3.5-1-1.7-3.1-3-5.5-3.5.3-.6.5-1.3.5-2A4.5 4.5 0 0 0 12 2zm0 2c1.4 0 2.5 1.1 2.5 2.5S13.4 9 12 9s-2.5-1.1-2.5-2.5S10.6 4 12 4zm0 11c1.4 0 2.5 1.1 2.5 2.5S13.4 20 12 20s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5z" />
      </svg>
    );
  }

  if (normalized === "git") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#F05032">
        <path d="M21.6 10.9L13.1 2.4c-.6-.6-1.5-.6-2.1 0L8.9 4.5l2.7 2.7c.6-.2 1.4 0 1.9.5.5.5.7 1.3.5 1.9l2.6 2.6c.6-.2 1.4 0 1.9.5.8.8.8 2 0 2.8-.8.8-2 .8-2.8 0-.6-.6-.7-1.4-.5-2.1L12.7 10v4.7c.2.2.4.4.4.7 0 1.1-.9 2-2 2s-2-.9-2-2c0-.8.5-1.5 1.2-1.8V9.3c-.7-.3-1.2-1-1.2-1.8 0-.4.1-.7.3-1L6.8 4.2 2.4 8.6c-.6.6-.6 1.5 0 2.1l8.5 8.5c.6.6 1.5.6 2.1 0l8.6-8.5c.6-.5.6-1.4 0-2z" />
      </svg>
    );
  }

  if (normalized.includes("github")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.8 1.1a9.8 9.8 0 0 1 5.2 0c2-1.4 2.8-1.1 2.8-1.1.6 1.5.2 2.5.1 2.8.7.7 1 1.7 1 2.8 0 3.9-2.3 4.7-4.6 5 .4.3.7 1 .7 2v3c0 .3.2.6.7.5A10 10 0 0 0 22 12 10 10 0 0 0 12 2z" />
      </svg>
    );
  }

  if (normalized.includes("three")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
        <path d="M3 21l9-18 9 18H3zm3.8-2h10.4L12 7.6 6.8 19z" />
      </svg>
    );
  }

  if (normalized.includes("inngest")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <circle cx="12" cy="12" r="10" fill="#1E1B4B" stroke="#6366F1" strokeWidth="2" />
        <path d="M8 12l3 3 5-6" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (normalized.includes("neon")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#00E599">
        <path d="M3 19V5h4l7 9V5h3v14h-4l-7-9v9H3z" />
      </svg>
    );
  }

  if (normalized.includes("java") && !normalized.includes("script")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#F89820">
        <path d="M9.5 15.2c-2.4-.2-4.2-.6-4.2-1.1 0-.6 2.3-1.1 5.3-1.1 3.5 0 5.8.6 5.8 1.2 0 .5-1.5.9-3.7 1.1l-.8.1-.8-.1-.8-.1c-.3 0-.5-.1-.8-.1zm-4-3.3c-1.5-.2-2.3-.5-2.3-.9 0-.6 2-1 4.7-1 2.9 0 5 .5 5 1 0 .4-1 .8-2.6.9l-.7.1-.7-.1zm11.2 5.5c-3 .5-6.5.5-9.3 0-1-.2-1.7-.4-1.7-.7 0-.4 1.1-.7 2.7-.9 2.7-.3 6.1-.3 8.8 0 1.4.2 2.2.5 2.2.8 0 .3-.9.6-2.7.8z" />
      </svg>
    );
  }

  if (normalized === "c") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#A8B9CC">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10c0-1.8-.5-3.5-1.4-5l-2.4 1.4c.5 1.1.8 2.3.8 3.6 0 3.9-3.1 7-7 7s-7-3.1-7-7 3.1-7 7-7c1.3 0 2.5.3 3.6.8l1.4-2.4C15.5 2.5 13.8 2 12 2z" />
      </svg>
    );
  }

  if (normalized.includes("html")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#E34F26">
        <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.6 5.4h-9l.2 2.4h8.6l-.6 6.6-4.8 1.3-4.8-1.3-.3-3.6h2.4l.2 1.8 2.5.7 2.5-.7.3-3.1H6.7L6 4.3h12l-.4 3.1z" />
      </svg>
    );
  }

  if (normalized.includes("css")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#1572B6">
        <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.6 5.4h-9l.2 2.4h8.6l-.6 6.6-4.8 1.3-4.8-1.3-.3-3.6h2.4l.2 1.8 2.5.7 2.5-.7.3-3.1H6.7L6 4.3h12l-.4 3.1z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
