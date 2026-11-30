export function Logo({ className = 'h-10 w-10', showText = true, lightText = false }) {
  return (
    <div className="inline-flex min-w-0 items-center gap-1.5 sm:gap-2">
      <img
        src="/logo.webp"
        alt="Academy of Alchemists Foundation Logo"
        className={`${className} w-auto shrink-0 rounded-md bg-black object-contain ring-1 ring-gold/40`}
      />
      {showText && (
        <div className="min-w-0 leading-tight">
          <span
            className={`block text-[10px] font-semibold tracking-wide min-[360px]:text-[11px] min-[375px]:text-[12px] sm:text-[13.5px] lg:text-[15px] xl:text-lg ${
              lightText ? 'text-white' : 'text-forest'
            } font-serif`}
          >
            Academy of Alchemists
          </span>
          <span
            className={`block text-[7px] font-medium uppercase tracking-[0.14em] min-[360px]:text-[7.5px] sm:text-[9px] sm:tracking-[0.18em] lg:tracking-[0.2em] ${
              lightText ? 'text-gold' : 'text-leaf'
            }`}
          >
            Foundation
          </span>
        </div>
      )}
    </div>
  );
}

