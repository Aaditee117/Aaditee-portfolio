export default function GeometricLogo() {
  return <div className="brand" aria-label="Aaditee Agrawal home">
    <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true">
      <defs><clipPath id="clip"><circle cx="24" cy="24" r="21" /></clipPath><pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".55" fill="var(--ink)" opacity=".24" /></pattern></defs>
      <circle cx="24" cy="24" r="21" fill="var(--sand)" /><rect x="3" y="3" width="42" height="25" fill="url(#dots)" clipPath="url(#clip)" />
      <path d="M3 29 C12 22 17 29 24 31 S37 22 45 26 V45 H3Z" fill="var(--ink)" clipPath="url(#clip)" />
    </svg><span />
  </div>;
}
