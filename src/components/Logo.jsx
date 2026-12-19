// Stylised candi bentar (Balinese split gate)
export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="logo">
      <rect width="40" height="40" rx="9" fill="#1f1a17" />
      <path fill="#f08a24" d="M5 34V20h2v-4h2v-4h2V8h2V4h4v30z" />
      <path fill="#f08a24" d="M35 34V20h-2v-4h-2v-4h-2V8h-2V4h-4v30z" />
      <circle cx="20" cy="12" r="2.2" fill="#e8613c" />
    </svg>
  );
}
