// The PAMIRA logo. Two copies are in the page; CSS shows the one that suits the current theme.
export default function Logo({ className = "" }) {
  return (
    <>
      <img className={`logo-light ${className}`} src="/logo.png" alt="PAMIRA" />
      <img className={`logo-dark ${className}`} src="/logo-dark.png" alt="PAMIRA" />
    </>
  );
}
