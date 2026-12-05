import { PreparedImage } from "@/components/media/prepared-image";
import type { ClientLogo } from "@/data/trust";

// Pixel bounds of the artwork inside each PNG's transparent canvas.
const artwork: Record<string, { width: number; height: number; left: number; top: number; inkWidth: number; inkHeight: number; size: string }> = {
  protronics: { width: 58, height: 64, left: 0, top: 1, inkWidth: 58, inkHeight: 63, size: "h-8" },
  suprabase: { width: 58, height: 66, left: 13, top: 13, inkWidth: 31, inkHeight: 44, size: "h-7" },
  zentra: { width: 70, height: 58, left: 11, top: 14, inkWidth: 49, inkHeight: 29, size: "h-[19px]" },
  harbor: { width: 60, height: 58, left: 12, top: 11, inkWidth: 48, inkHeight: 37, size: "h-6" },
  emori: { width: 225, height: 70, left: 20, top: 11, inkWidth: 109, inkHeight: 48, size: "h-8" },
};

function BrandImage({ id, src, alt }: { id: string; src: string; alt: string }) {
  const bounds = artwork[id];
  if (!bounds) {
    return id === "jyoti-sarees" ? (
      <PreparedImage src={src} alt={alt} width={2056} height={765} sizes="128px" className="h-auto w-28 shrink-0 rounded-md xl:w-32" />
    ) : (
      <PreparedImage src={src} alt={alt} width={40} height={40} className="size-9 shrink-0 object-contain" />
    );
  }

  return (
    <span className={`relative block shrink-0 overflow-hidden ${bounds.size}`} style={{ aspectRatio: `${bounds.inkWidth} / ${bounds.inkHeight}` }}>
      <PreparedImage
        src={src}
        alt={alt}
        width={bounds.width}
        height={bounds.height}
        sizes={`${bounds.width}px`}
        className="absolute h-auto max-w-none"
        style={{
          width: `${100 * bounds.width / bounds.inkWidth}%`,
          left: `${-100 * bounds.left / bounds.inkWidth}%`,
          top: `${-100 * bounds.top / bounds.inkHeight}%`,
        }}
      />
    </span>
  );
}

function ProjectBrandList({ brands, hidden = false }: { brands: ClientLogo[]; hidden?: boolean }) {
  return (
    <ul
      className="project-brand-list"
      aria-hidden={hidden || undefined}
    >
      {brands.map((project) => {
        const isWordmark =
          project.id === "emori" ||
          project.id === "jyoti-sarees";
        const isTechways = project.id === "techways-inc";

        return (
          <li
            key={project.id}
            className="flex min-h-[76px] shrink-0 items-center gap-2.5 text-neutral-500 transition-[filter,color] duration-300 [filter:grayscale(1)] hover:[filter:grayscale(0)]"
            style={{ color: project.color ?? "currentColor" }}
          >
            {isTechways ? (
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#1f4e8c] text-white shadow-sm" aria-hidden>
                <svg viewBox="0 0 24 24" className="size-6" fill="none">
                  <path d="M4 6h16v4h-6v9h-4v-9H4V6Z" fill="currentColor" />
                  <path d="M16.5 14.5 20 18l-3.5 3.5" stroke="#a9d1ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            ) : project.src ? (
              <BrandImage
                id={project.id}
                src={project.src}
                alt={isWordmark ? project.name : ""}
              />
            ) : null}
            {isTechways ? (
              <span className="whitespace-nowrap text-[13px] font-semibold tracking-tight text-neutral-700 sm:text-[15px]">
                Techways Inc.
              </span>
            ) : !isWordmark ? (
              <span className="whitespace-nowrap text-[15px] font-medium tracking-tight text-neutral-700 sm:text-base">
                {project.name}
              </span>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectBrandRow({ brands }: { brands: ClientLogo[] }) {
  return (
    <div
      className="project-brand-viewport mt-4 w-full pt-1 md:mt-5"
      role="region"
      aria-label="Waleion client logos"
    >
      <div className="project-brand-track flex w-max">
        <ProjectBrandList brands={brands} />
        <ProjectBrandList brands={brands} hidden />
      </div>
    </div>
  );
}
