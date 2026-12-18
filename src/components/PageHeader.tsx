interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
}

export function PageHeader({ kicker, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F46] via-[#113675] to-[#1769D2] text-white py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#42C6D9]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-56 w-56 rounded-full bg-[#EAF4FF]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#42C6D9]">
            {kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-sky-100/85 leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
