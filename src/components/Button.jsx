/**
 * Reusable luxury button / link CTA component.
 * Renders an anchor when `href` is provided, otherwise a native button.
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFB13B]';

  const variants = {
    primary:
      'bg-brand-gradient text-[#080808] border border-[#FD9007] hover:brightness-110',
    outline:
      'bg-transparent text-[#FFFFFF] border border-[#292929] hover:border-[#FD9007] hover:text-[#FFB13B]',
    ghost:
      'bg-transparent text-[#B8B8B8] hover:text-[#FFFFFF] border border-transparent',
  };

  const combinedClassName = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClassName} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
