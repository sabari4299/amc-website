// Brand icons for social links (Heroicons has no brand logos).
const paths = {
  facebook: (
    <path d="M14 8h2V4h-2.5C11 4 10 5.5 10 7.5V10H8v3h2v7h3v-7h2.2l.5-3H13V7.8c0-.5.3-.8 1-.8z" />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r=".5" />
    </>
  ),
  linkedin: <path d="M6 10v8M6 6.5v.5M10.5 18v-8M10.5 13c0-2 1.2-3 2.8-3s2.7 1 2.7 3v5" />,
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5v5l4.5-2.5z" />
    </>
  ),
  x: <path d="M5 5l14 14M19 5L5 19" />,
};

export default function SocialIcon({ name, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
