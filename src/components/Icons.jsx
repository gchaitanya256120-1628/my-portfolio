export function BrandLogoMark({ size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brandHexGrad" x1="4" y1="3" x2="32" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d8b4fe" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
      </defs>
      <path
        d="M18 2.5L31.4 10.25V25.75L18 33.5L4.6 25.75V10.25L18 2.5Z"
        fill="rgba(168, 85, 247, 0.14)"
        stroke="url(#brandHexGrad)"
        strokeWidth="2.2"
      />
      <path
        d="M21.5 13.2C20.4 12.1 18.8 11.5 17 11.5C13.4 11.5 10.6 14.3 10.6 18C10.6 21.7 13.4 24.5 17 24.5C18.8 24.5 20.4 23.9 21.5 22.8"
        stroke="#f5f4fb"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M20.5 18H26.5M26.5 18L24.2 15.7M26.5 18L24.2 20.3"
        stroke="#c084fc"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SocialIcon({ id, size = 18 }) {
  switch (id) {
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      )
    case 'leetcode':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 00-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835 0 1.498.513 2.895 1.494 3.875l4.347 4.361c.981.979 2.337 1.452 3.834 1.452s2.853-.512 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039z"
            fill="currentColor"
          />
          <path
            d="M20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"
            fill="#c084fc"
          />
        </svg>
      )
    case 'codechef':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6.5 11.5C4.5 11.5 3.5 9.8 4 8c.4-1.5 1.8-2.4 3.3-2.2.8-1.5 2.7-2.3 4.7-2.3s3.9.8 4.7 2.3c1.5-.2 2.9.7 3.3 2.2.5 1.8-.5 3.5-2.5 3.5" />
          <path d="M7 11.5v5.8c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2v-5.8" />
          <path d="M9.5 14.5h5" stroke="#c084fc" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      )
    default:
      return null
  }
}

export function TechIcon({ id, size = 28 }) {
  switch (id) {
    case 'c':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon
            points="16,3 27.5,9.6 27.5,22.4 16,29 4.5,22.4 4.5,9.6"
            fill="rgba(96, 165, 250, 0.14)"
            stroke="#60a5fa"
            strokeWidth="1.8"
          />
          <path
            d="M20.2 12.2C19.1 11 17.6 10.4 15.8 10.4C12.5 10.4 10.2 12.8 10.2 16C10.2 19.2 12.5 21.6 15.8 21.6C17.6 21.6 19.1 21 20.2 19.8"
            stroke="#e2e8f0"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M15.8 4.5C11.2 4.5 11.5 6.5 11.5 6.5V9.8H16V10.8H9.5C9.5 10.8 5.5 10.3 5.5 15.2C5.5 20.1 8.9 19.9 8.9 19.9H11V17.4C11 17.4 10.9 14.3 14.1 14.3H18.4C18.4 14.3 21 14.3 21 11.7V7.2C21 7.2 21.4 4.5 15.8 4.5Z"
            fill="rgba(96, 165, 250, 0.25)"
            stroke="#60a5fa"
            strokeWidth="1.5"
          />
          <path
            d="M16.2 27.5C20.8 27.5 20.5 25.5 20.5 25.5V22.2H16V21.2H22.5C22.5 21.2 26.5 21.7 26.5 16.8C26.5 11.9 23.1 12.1 23.1 12.1H21V14.6C21 14.6 21.1 17.7 17.9 17.7H13.6C13.6 17.7 11 17.7 11 20.3V24.8C11 24.8 10.6 27.5 16.2 27.5Z"
            fill="rgba(250, 204, 21, 0.22)"
            stroke="#facc15"
            strokeWidth="1.5"
          />
          <circle cx="13.8" cy="7.3" r="1" fill="#e2e8f0" />
          <circle cx="18.2" cy="24.7" r="1" fill="#e2e8f0" />
        </svg>
      )
    case 'html':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M6 5H26L24.2 24.5L16 27L7.8 24.5L6 5Z"
            fill="rgba(251, 146, 60, 0.16)"
            stroke="#fb923c"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M11 11H21M11.4 15.5H20.4L19.9 20.8L16 22L12.1 20.8L11.8 18"
            stroke="#fed7aa"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'css':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M6 5H26L24.2 24.5L16 27L7.8 24.5L6 5Z"
            fill="rgba(56, 189, 248, 0.16)"
            stroke="#38bdf8"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M11 11H21L20.4 15.5H12.5M20.2 15.5L19.7 20.8L16 22L12.3 20.8L12 18.2"
            stroke="#bae6fd"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'sql':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="9" ry="3.5" fill="rgba(168, 85, 247, 0.2)" stroke="#c084fc" strokeWidth="1.8" />
          <path d="M7 8.5V23.5C7 25.4 11 27 16 27C21 27 25 25.4 25 23.5V8.5" stroke="#c084fc" strokeWidth="1.8" />
          <path d="M7 16C7 17.9 11 19.5 16 19.5C21 19.5 25 17.9 25 16" stroke="#a855f7" strokeWidth="1.6" />
        </svg>
      )
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.4" fill="#38bdf8" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.6" stroke="#38bdf8" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.6" stroke="#38bdf8" strokeWidth="1.6" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.6" stroke="#38bdf8" strokeWidth="1.6" transform="rotate(120 16 16)" />
        </svg>
      )
    default:
      return null
  }
}
