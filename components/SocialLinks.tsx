// Placeholder hrefs — point these at your real profiles before shipping.
const LINKS = [
  { label: "Instagram", href: "#", icon: CameraIcon },
  { label: "YouTube", href: "#", icon: PlayRectIcon },
  { label: "Email", href: "mailto:hello@example.com", icon: MailIcon },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-3 text-white/75 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
      {LINKS.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="flex h-6 w-6 items-center justify-center transition hover:text-white"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PlayRectIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]">
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
      <path d="M10.5 9.5v5l4.3-2.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </svg>
  );
}
