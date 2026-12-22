export function Logo({ className = 'h-7' }: { className?: string }) {
  return (
    <>
      <img src="/togu-logo.svg" alt="Togu" className={`w-auto dark:hidden ${className}`} />
      <img src="/togu-logo-on-dark.svg" alt="Togu" className={`hidden w-auto dark:block ${className}`} />
      <span className="label pt-1">Docs</span>
    </>
  );
}
