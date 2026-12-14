/**
 * Local bundled vector logos for Contact channels & Location.
 * Zero external URLs so icons never break or depend on third-party CDNs.
 */
export function ContactIcon({ label }) {
  const key = (label || '').toLowerCase();

  if (key === 'email') {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="#EA4335" fillOpacity="0.18" stroke="#F87171" strokeWidth="1.5" />
        <path
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 6.5 12 13l8-6.5"
        />
      </svg>
    );
  }

  if (key === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0A66C2" />
        <path
          fill="#FFFFFF"
          d="M7.5 9.8v7.4H5.1V9.8h2.4zm-1.2-3.7c.8 0 1.3.5 1.3 1.2s-.5 1.2-1.3 1.2h0c-.8 0-1.3-.5-1.3-1.2s.5-1.2 1.3-1.2zm4.8 3.7v1c.4-.6 1.2-1.2 2.4-1.2 1.8 0 3.1 1.1 3.1 3.5v4.1h-2.4v-3.7c0-1-.4-1.7-1.3-1.7-.7 0-1.2.5-1.4 1-.1.2-.1.4-.1.7v3.7H9V9.8h2.1z"
        />
      </svg>
    );
  }

  if (key === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.337 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.338 1.912-1.3 2.75-1.026 2.75-1.026.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.688 0 3.837-2.337 4.687-4.562 4.937.362.313.675.913.675 1.85 0 1.338-.013 2.413-.013 2.75 0 .263.188.575.688.475A10.005 10.005 0 0 0 22 12c0-5.525-4.475-10-10-10z"
        />
      </svg>
    );
  }

  if (key === 'hackerrank') {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path
          fill="#00EA64"
          d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2zm3.2 14.3h-2.1v-3.4h-2.2v3.4H8.8V7.7h2.1v3.4h2.2V7.7h2.1v8.6z"
        />
      </svg>
    );
  }

  if (key === 'leetcode') {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path
          fill="#FFA116"
          d="M13.5 3.6a1.1 1.1 0 0 1 1.5 1.5l-6.4 6.5a2 2 0 0 0 0 2.8l3.7 3.7a2 2 0 0 0 2.8 0l2.1-2.1a1.1 1.1 0 1 1 1.6 1.5l-2.1 2.2a4.2 4.2 0 0 1-5.9 0l-3.7-3.7a4.2 4.2 0 0 1 0-6l6.4-6.4z"
        />
        <path
          fill="#FFFFFF"
          d="M12.4 13.1h6.8a1.1 1.1 0 1 1 0 2.2h-6.8a1.1 1.1 0 1 1 0-2.2z"
        />
        <path
          fill="#B3B3B3"
          d="M10.1 7.2a1.1 1.1 0 0 1 1.5 0l3.7 3.7a1.1 1.1 0 1 1-1.5 1.5l-3.7-3.7a1.1 1.1 0 0 1 0-1.5z"
        />
      </svg>
    );
  }

  if (key === 'location') {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path
          fill="#A855F7"
          fillOpacity="0.24"
          stroke="#C084FC"
          strokeWidth="1.6"
          d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"
        />
        <circle cx="12" cy="10" r="2.2" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="#C084FC" strokeWidth="1.6" />
      <path
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        d="M3.8 12h16.4M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5z"
      />
    </svg>
  );
}
