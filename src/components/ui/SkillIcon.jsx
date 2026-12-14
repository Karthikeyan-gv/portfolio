/**
 * Lightweight inline vector logos/icons for each technical skill.
 * Zero external network calls or icon-pack bundle bloat.
 */
export function SkillIcon({ name }) {
  const key = (name || '').toLowerCase();

  // C
  if (key === 'c') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="#659AD2"
          d="M12 2 3.5 7v10L12 22l8.5-5V7L12 2zm0 4.2a5.8 5.8 0 0 1 5 2.9l-2.6 1.5a2.8 2.8 0 1 0 0 2.8l2.6 1.5a5.8 5.8 0 1 1-5-8.7z"
        />
      </svg>
    );
  }

  // Java
  if (key === 'java') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="#F89820"
          d="M10.5 3.2c1.4 1.6-2 3.4-1 5.2.6 1.1 2.4 1.8 2.2 3.3-.2 1.2-1.6 2-2.2 2.4 1.6-.2 3.8-1.1 4-2.8.2-1.7-1.6-2.5-1.9-3.8-.3-1.2 1-2.5-.1-4.3zM14.2 5.4c.8 1.1-1 2.2-.4 3.4.4.7 1.3 1.2 1.2 2.1-.1.8-1 1.4-1.4 1.7 1-.2 2.4-.7 2.5-1.9.1-1.1-1-1.7-1.2-2.6-.2-.8.6-1.7-.7-2.7z"
        />
        <path
          fill="#5382A1"
          d="M6.5 15.5c2.8.8 8.2.8 10.6-.2.9-.4 1.8.2 1.4 1-.6 1.2-2.6 1.6-4.2 1.8-3 .4-6.9.2-8.8-.7-1-.5-.2-1.6 1-1.9zm1.1 3c2.4.6 6.4.6 8.6-.1.7-.2 1.3.3.9.9-.8 1-3.1 1.4-5.2 1.4-2.2 0-4.3-.4-5.1-1.2-.5-.5.1-1.2.8-1z"
        />
      </svg>
    );
  }

  // Python
  if (key === 'python') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C8.7 2 8.9 3.4 8.9 3.4v1.5h3.1v.5H7.6S5.5 5.2 5.5 8.5s1.8 3.2 1.8 3.2h1.1V10s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V3.7S15.3 2 11.9 2zm-1.7 1.1a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c3.2 0 3-1.4 3-1.4v-1.5H12v-.5h4.4s2.1.2 2.1-3.1-1.8-3.2-1.8-3.2h-1.1V14s.1 1.8-1.8 1.8h-3.1s-1.7 0-1.7 1.7v2.8S8.7 22 12.1 22zm1.7-1.1a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z"
        />
      </svg>
    );
  }

  // JavaScript
  if (key === 'javascript' || key === 'js') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
        <path
          fill="#111111"
          d="M11.2 15.8c0 1.5-.9 2.2-2.2 2.2-1 0-1.6-.5-2-1.2l1.1-.7c.2.4.5.7.9.7.4 0 .7-.2.7-.9v-4.5h1.5v4.4zm6.4.4c0 1.2-.9 1.8-2.3 1.8-1.2 0-2-.5-2.5-1.3l1.1-.7c.3.5.7.8 1.4.8.6 0 1-.2 1-.6 0-.4-.3-.6-1.1-.9l-.4-.2c-1.1-.4-1.8-1-1.8-2.1 0-1.1.9-1.8 2.2-1.8 1 0 1.7.4 2.1 1.2l-1.1.7c-.2-.4-.5-.6-1-.6s-.8.3-.8.6c0 .4.3.6 1 .9l.4.2c1.2.5 1.8 1 1.8 2z"
        />
      </svg>
    );
  }

  // HTML
  if (key === 'html') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path fill="#E34F26" d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" />
        <path
          fill="#FFFFFF"
          d="M7.2 7.2h9.6l-.3 2.2H9.6l.2 2.1h6.5l-.5 5-3.8 1-3.8-1-.3-2.9h2.2l.1 1.4 1.8.5 1.8-.5.2-2H7.8l-.6-5.8z"
        />
      </svg>
    );
  }

  // CSS
  if (key === 'css') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path fill="#1572B6" d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" />
        <path
          fill="#FFFFFF"
          d="M7.3 7.2h9.4l-.2 2.1H9.7l.2 1.9h6.4l-.5 5.2-3.8 1-3.8-1-.2-2.6h2.1l.1 1.2 1.8.5 1.8-.5.2-2H7.8l-.5-5.8z"
        />
      </svg>
    );
  }

  // Bootstrap
  if (key === 'bootstrap') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="4" fill="#7952B3" />
        <path
          fill="#FFFFFF"
          d="M9 7.5h3.6c1.6 0 2.7.8 2.7 2.1 0 .9-.5 1.6-1.4 1.9 1.1.3 1.8 1.1 1.8 2.2 0 1.5-1.2 2.4-3 2.4H9V7.5zm1.7 3.4h1.7c.8 0 1.3-.4 1.3-1s-.5-1-1.3-1h-1.7v2zm0 3.8h1.9c.9 0 1.5-.4 1.5-1.1s-.6-1.1-1.5-1.1h-1.9v2.2z"
        />
      </svg>
    );
  }

  // React / React.js
  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.3">
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </g>
      </svg>
    );
  }

  // Node.js
  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="#5FA04E"
          d="M12 2.5 4 7.1v9.8l8 4.6 8-4.6V7.1L12 2.5zm0 2.6 5.7 3.3v6.8L12 18.5l-5.7-3.3V8.4L12 5.1z"
        />
        <circle cx="12" cy="12" r="2.3" fill="#8CC84B" />
      </svg>
    );
  }

  // Express.js
  if (key.includes('express')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="#E4E4E7" strokeWidth="1.5" />
        <path
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 14.5 11.2 9.5M7.5 9.5l3.7 5M13.5 12h3.8c0-1.5-.8-2.4-2-2.4s-2.1 1-2.1 2.4.8 2.4 2.2 2.4c.8 0 1.4-.3 1.8-.8"
        />
      </svg>
    );
  }

  // Spring Boot
  if (key.includes('spring')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="#6DB33F"
          d="M20.2 5.2c-2.3 1.4-4.7 1.3-7.6 1.5-4.3.3-7.6 3.5-7.6 7.5 0 2.6 1.3 4.8 3.4 6 2.8-3.6 6.2-5.4 9.7-6.4-2.8 1.5-5.7 3.5-8 6.8 1 .3 2 .4 3.1.4 4.7 0 8.3-3.7 8.3-8.6 0-2.6-.5-5.1-1.3-7.2z"
        />
      </svg>
    );
  }

  // REST APIs
  if (key.includes('rest') || key.includes('api')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="none"
          stroke="#C084FC"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.5 7 4 12l4.5 5M15.5 7 20 12l-4.5 5M13 6l-2 12"
        />
      </svg>
    );
  }

  // MongoDB
  if (key.includes('mongo')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="#47A248"
          d="M12 2.4c-.3.8-4.5 4.8-4.5 9.8 0 3.7 2.2 6.6 4.1 7.8v1.6h.8V20c1.9-1.2 4.1-4.1 4.1-7.8 0-5-4.2-9-4.5-9.8z"
        />
        <path fill="#B8E994" d="M12 4.8v14.8c1.5-1.1 3.3-3.5 3.3-7.2 0-3.8-2.2-6.5-3.3-7.6z" />
      </svg>
    );
  }

  // MySQL
  if (key.includes('mysql')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7" ry="2.6" fill="#00758F" />
        <path
          fill="none"
          stroke="#F29111"
          strokeWidth="1.6"
          d="M5 6.5v5c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-5M5 11.5v5c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-5"
        />
      </svg>
    );
  }

  // SQL
  if (key === 'sql') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7" ry="2.5" fill="#60A5FA" />
        <path
          fill="none"
          stroke="#93C5FD"
          strokeWidth="1.6"
          d="M5 6.5v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-5M5 11.5v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-5"
        />
      </svg>
    );
  }

  // Git
  if (key === 'git') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="#F05032"
          d="M21.6 11.2 12.8 2.4a1.3 1.3 0 0 0-1.8 0L9.2 4.2l2.3 2.3a1.5 1.5 0 0 1 1.9 1.9l2.2 2.2a1.5 1.5 0 1 1-.9.9l-2-2v5.4a1.5 1.5 0 1 1-1.2 0V9.3a1.5 1.5 0 0 1-.8-2L8.4 5 2.4 11a1.3 1.3 0 0 0 0 1.8l8.8 8.8a1.3 1.3 0 0 0 1.8 0l8.6-8.6a1.3 1.3 0 0 0 0-1.8z"
        />
      </svg>
    );
  }

  // GitHub
  if (key === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.337 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.338 1.912-1.3 2.75-1.026 2.75-1.026.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.688 0 3.837-2.337 4.687-4.562 4.937.362.313.675.913.675 1.85 0 1.338-.013 2.413-.013 2.75 0 .263.188.575.688.475A10.005 10.005 0 0 0 22 12c0-5.525-4.475-10-10-10z"
        />
      </svg>
    );
  }

  // VS Code
  if (key.includes('vs code') || key.includes('vscode')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path
          fill="#007ACC"
          d="M17.5 2.5 9.4 10 5 6.6 3.2 7.8v8.4L5 17.4 9.4 14l8.1 7.5 3.3-1.6V4.1l-3.3-1.6zm-.3 4.8v9.4L11.8 12l5.4-4.7z"
        />
      </svg>
    );
  }

  // Postman
  if (key.includes('postman')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="#FF6C37" />
        <path
          fill="#FFFFFF"
          d="M15.8 7.8 9.2 12.2l2.1 2.1 4.5-6.5zm-5.2 7.2-1.8 1.4.4-2.1 1.4.7z"
        />
      </svg>
    );
  }

  // Data Structures & Algorithms (DSA)
  if (key.includes('data structures') || key.includes('dsa')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <path stroke="#A78BFA" strokeWidth="1.5" d="M12 6 6.5 12M12 6l5.5 6M6.5 12 4.5 18M6.5 12l3 6M17.5 12l2 6" />
        <circle cx="12" cy="5.5" r="2" fill="#DDD6FE" />
        <circle cx="6.5" cy="12" r="1.8" fill="#A855F7" />
        <circle cx="17.5" cy="12" r="1.8" fill="#A855F7" />
        <circle cx="4.5" cy="18" r="1.6" fill="#C4B5FD" />
        <circle cx="9.5" cy="18" r="1.6" fill="#C4B5FD" />
        <circle cx="19.5" cy="18" r="1.6" fill="#C4B5FD" />
      </svg>
    );
  }

  // Object-Oriented Programming (OOP)
  if (key.includes('object-oriented') || key.includes('oop')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
        <rect x="3.5" y="4" width="7" height="6" rx="1.5" fill="#C084FC" />
        <rect x="13.5" y="4" width="7" height="6" rx="1.5" fill="#8B5CF6" />
        <rect x="8.5" y="14" width="7" height="6" rx="1.5" fill="#DDD6FE" />
        <path stroke="#A78BFA" strokeWidth="1.4" d="M7 10v2h10v-2M12 12v2" />
      </svg>
    );
  }

  // Fallback geometric node icon
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true">
      <circle cx="12" cy="12" r="5" fill="#A855F7" />
    </svg>
  );
}
