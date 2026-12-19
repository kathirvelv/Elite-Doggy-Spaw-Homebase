import logoImg from '../assets/logo.jpg';

export default function Logo({ size = 'md', showSubtitle = true, light = false }) {
  const iconSize =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10 lg:h-11 lg:w-11';
  const titleSize =
    size === 'sm'
      ? 'text-[15px]'
      : size === 'lg'
        ? 'text-xl'
        : 'text-[16px] sm:text-[17px] lg:text-[18px]';

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3">
      <div
        className={`relative ${iconSize} shrink-0 overflow-hidden rounded-full border border-sand bg-white p-0.5 shadow-sm`}
      >
        <img
          src={logoImg}
          alt="Elite Doggy Spaw Homebase emblem"
          className="h-full w-full scale-[1.52] rounded-full object-cover mix-blend-multiply"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-serif ${titleSize} font-semibold tracking-tight ${
            light ? 'text-white' : 'text-ink'
          }`}
        >
          Elite Doggy Spaw
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 whitespace-nowrap font-sans text-[10px] font-semibold uppercase tracking-[0.18em] ${
              light ? 'text-sage-100' : 'text-sage-600'
            }`}
          >
            Homebase · Smithfield
          </span>
        )}
      </div>
    </div>
  );
}
