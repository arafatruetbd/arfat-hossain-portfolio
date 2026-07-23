import Image from "next/image";

export function TrustStrip() {
  const organizations = [
    {
      name: "PETRONAS Digital",
      role: "Enterprise Software",
      logo: "/icons/logos/petronas.svg",
    },
    {
      name: "Market Bangla",
      role: "Product Leadership",
      logo: "/icons/logos/marketbangla.svg",
    },
    {
      name: "Patricius IT",
      role: "Software Engineering",
      logo: "/icons/logos/patricius.svg",
    },
    {
      name: "AStA Universität Siegen",
      role: "University Platform",
      logo: "/icons/logos/asta.svg",
    },
  ];

  return (
    <section
      aria-label="Organizations and teams"
      className="overflow-hidden border-y border-slate-800/60 bg-navy-950/80 py-3.5 lg:py-4 xl:py-6 shrink-0"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          
          {/* Section Label */}
          <div className="flex shrink-0 items-center gap-2.5 lg:w-[200px]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="whitespace-nowrap text-xs xl:text-sm font-semibold uppercase tracking-wider text-slate-300">
              Experience Across
            </span>
          </div>

          <div className="hidden h-7 w-px bg-slate-800/80 lg:block" />

          {/* Clean Organization SVG Logo Grid with 44x44px containers and consistent SVG icons */}
          <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 xl:gap-12 items-center">
            {organizations.map((org) => (
              <div
                key={org.name}
                className="flex items-center gap-3 shrink-0"
              >
                {/* 44x44px Normalized Container */}
                <div className="w-[38px] h-[38px] xl:w-[44px] xl:h-[44px] rounded-xl bg-navy-900 border border-slate-800 shrink-0 flex items-center justify-center p-1.5 xl:p-2 shadow-sm">
                  <Image
                    src={org.logo}
                    alt={org.name}
                    width={32}
                    height={32}
                    className="w-7 h-7 xl:w-8 xl:h-8 object-contain opacity-100 shrink-0"
                  />
                </div>

                {/* Organization Name & Role */}
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-200">
                    {org.name}
                  </div>
                  <div className="text-xs text-slate-300 font-medium">
                    {org.role}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}




