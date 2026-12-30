import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";

type Project = ArchiveWork & {
  year: string;
};

type HomePhoto = { image: string; alt: string; alignBottom?: boolean };

type ArchiveWork = {
  slug: string;
  title: string;
  location: string;
  image: string;
  alt: string;
  homePhoto?: HomePhoto[];
  description?: string;
};

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Lavori", href: "/lavori#anno-2026" },
  { label: "CV", href: "#cv" },
  { label: "Contatti", href: "#contatti" },
];

const archive: Record<string, ArchiveWork[]> = {
  "2026": [
    {
      slug: "pregare-per-abbraccio",
      title: "Pregare per un abbraccio",
      location: "Radicondoli, IT",
      image: `${import.meta.env.BASE_URL}images/pregare-abbraccio/pregare_cover_lab.webp`,
      alt: "Immagine completa pregare per un abbraccio",
      homePhoto: [
        {
          image: `${import.meta.env.BASE_URL}images/pregare-abbraccio/pregare_cover_home.webp`,
          alt: "Immagine evocativa pregare per un abbraccio"
        },
      ],
    },
    {
      slug: "fine-del-mondo",
      title: "La fine del mondo",
      location: "Villa Celle, IT",
      image: `${import.meta.env.BASE_URL}images/fine-del-mondo/tentativo2.webp`,
      alt: "Immagine Completa",
      homePhoto: [
        {
          image: `${import.meta.env.BASE_URL}images/fine-del-mondo/finemondo_cover_home.webp`,
          alt: "Immagine evocativa pregare per un abbraccio"
        },
      ],
    },
  ],
  "2025": [
    {
      slug: "alone",
      title: "Alone",
      location: "Roma, IT",
      image: `${import.meta.env.BASE_URL}images/alone/alone_cover_lav.webp`,
      alt: "Opera Intera Alone",
      homePhoto: [
        {
          image: `${import.meta.env.BASE_URL}images/alone/alone_cover_home.webp`,
          alt: "Immagine evocativa"
        },
      ],
    },
    {
      slug: "intermittenza",
      title: "Intermittenza",
      location: "",
      image: `${import.meta.env.BASE_URL}images/intermittenza/Intermittenza_cover_lav.webp`,
      alt: "Opera Intera Intermittenza",
      homePhoto: [
        {
          image: `${import.meta.env.BASE_URL}images/intermittenza/Intermittenza_cover_home.webp`,
          alt: "Dettaglio per Home Intermittenza"
        },
      ],
    },
    {
      slug: "pinocchio",
      title: "Pinocchio",
      location: "",
      image: `${import.meta.env.BASE_URL}images/pinocchio/pinocchio_cover_lav.webp`,
      alt: "Opera intera Pinocchio",
      homePhoto: [
        {
          image: `${import.meta.env.BASE_URL}images/pinocchio/pinocchio_home.webp`,
          alt: "Dettaglio per Home Pinocchio"
        },
      ],
    },
    {
      slug: "ver-sacrum",
      title: "Ver Sacrum",
      location: "Narni, IT",
      image: `${import.meta.env.BASE_URL}images/ver_sacrum/Lavori_cop.webp`,
      alt: "Dettaglio opera esterna Narni",
      homePhoto: [
        {
          image: `${import.meta.env.BASE_URL}images/ver_sacrum/Home_ghiande.JPG`,
          alt: "Dettaglio delle ghiande di Ver Sacrum-esterno",
        },
        {
          image: `${import.meta.env.BASE_URL}images/ver_sacrum/Home_esterno.webp`,
          alt: "Dettaglio delle ghiande di Ver Sacrum-interno",
        },
      ],
    },
  ],
  "2024": [
    {
      slug: "memoria-di-virbio",
      title: "Memoria di Virbio",
      location: "",
      image: `${import.meta.env.BASE_URL}images/memoria-virbio/Virbio_cover_lav.webp`,
      alt: "Immagine opera Memoria di Virbio",
      homePhoto: [{
        image: `${import.meta.env.BASE_URL}images/memoria-virbio/tentativo_1.webp`,
        alt: "Dettaglio bacca Virbio"
      }],
    },
  ],
  "2023": [
    {
      slug: "stagione-amore",
      title: "La stagione dell'amore",
      location: "Bologna, IT",
      image: `${import.meta.env.BASE_URL}images/stagione-amore/amore_cover_lav.webp`,
      alt: "Immagine per opera La stagione dell'amore",
      homePhoto: [{
        image: `${import.meta.env.BASE_URL}images/stagione-amore/amore_home.webp`,
        alt: "Dettaglio per Home",
      }],
    },
  ],
};

const archiveYears = Object.keys(archive).sort((a, b) => Number(b) - Number(a));
const projects: Project[] = archiveYears.flatMap((year) =>
  archive[year].map((work) => ({ ...work, year })),
);
const homeSlides = projects.flatMap((project) => {
  const photos: HomePhoto[] = project.homePhoto?.length ? project.homePhoto : [project];
  return photos.map((photo) => ({ project, photo }));
});
const homeSlideIndices = homeSlides.map((_, index) => index);
const activeNavClass = "text-[#b86b50]";

function readLocation() {
  const { pathname, hash } = window.location;
  return { pathname, hash };
}

export default function App() {
  const [{ selectedIndex }, setHomeSlides] = useState(() => ({
    selectedIndex: 0,
    remaining: homeSlideIndices.slice(1),
  }));
  const [{ pathname, hash }, setLocation] = useState(readLocation);
  const { project: selectedProject, photo: selectedHomePhoto } = homeSlides[selectedIndex];
  const openedProject = projects.find((project) => pathname === `/progetti/${project.slug}`);
  const isArchive = pathname === "/lavori";
  const activeNav =
    isArchive || openedProject
      ? "Lavori"
      : hash === "#contatti"
        ? "Contatti"
        : hash === "#cv"
          ? "CV"
          : "Home";

  useEffect(() => {
    const syncLocation = () => setLocation(readLocation());
    window.addEventListener("popstate", syncLocation);
    window.addEventListener("hashchange", syncLocation);
    return () => {
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("hashchange", syncLocation);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/lavori" || !window.location.hash) return;

    requestAnimationFrame(() => {
      document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth" });
    });
  }, [pathname]);

  const navigate = (event: MouseEvent<HTMLAnchorElement>, destination: string) => {
    event.preventDefault();
    window.history.pushState({}, "", destination);
    setLocation(readLocation());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateHome = (event: MouseEvent<HTMLAnchorElement>, hash = "#home") => {
    event.preventDefault();
    window.history.pushState({}, "", `/${hash}`);
    setLocation(readLocation());
    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const navigateToArchive = (event: MouseEvent<HTMLAnchorElement>, year: string) => {
    event.preventDefault();
    const hash = `#anno-${year}`;
    window.history.pushState({}, "", `/lavori${hash}`);
    setLocation(readLocation());
    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const showRandomPhoto = () => {
    const choice = Math.random();
    setHomeSlides((current) => {
      const available = current.remaining.length ? current.remaining : homeSlideIndices;
      const alternatives = available.filter(
        (index) => homeSlides[index].photo.image !== homeSlides[current.selectedIndex].photo.image,
      );
      const candidates = alternatives.length ? alternatives : available;
      const nextIndex = candidates[Math.floor(choice * candidates.length)];
      return { selectedIndex: nextIndex, remaining: available.filter((index) => index !== nextIndex) };
    });
  };

  return (
    <main className="min-h-screen bg-[#ebe9e3] text-[#171714]">
      <div className="mx-auto grid min-h-screen max-w-[1800px] grid-rows-[auto_1fr_auto] p-3 sm:p-5">
        <header
          id="home"
          className="flex min-h-16 items-center justify-between px-5 sm:min-h-20 sm:px-9"
        >
          <a
            style={
              {
                "--figma-make-local-effect-type": "DROP_SHADOW",
                textAlign: "left",
                display: "flex",
              } as CSSProperties & { "--figma-make-local-effect-type": string }
            }
            href="/#home"
            onClick={(event) => navigateHome(event)}
            className="group items-baseline gap-2 text-xl font-semibold tracking-[-0.04em] sm:text-2xl"
            aria-label="Studio Materia, torna alla home"
          >
            Marta Cornacchia
          </a>

          <nav aria-label="Navigazione principale">
            <ul className="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.13em] sm:gap-8 sm:text-xs">
              {navigation.map((item, index) =>
                item.label === "Lavori" ? (
                  <li key={item.label} className="group/menu relative hidden sm:block">
                    <a
                      href={item.href}
                      onClick={(event) => navigateToArchive(event, "2026")}
                      className={`relative block py-2 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 ${activeNav === item.label ? activeNavClass : "hover:opacity-60"}`}
                      aria-current={isArchive ? "page" : openedProject ? "true" : undefined}
                      aria-haspopup="true"
                    >
                      {item.label}
                    </a>
                    <div className="invisible absolute top-full left-1/2 z-40 w-36 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/menu:visible group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100">
                      <div className="border border-[#171714] bg-[#ebe9e3] p-2 shadow-[6px_6px_0_#171714]">
                        {archiveYears.map((year) => (
                          <a
                            key={year}
                            href={`/lavori#anno-${year}`}
                            onClick={(event) => navigateToArchive(event, year)}
                            className="group/year flex items-center justify-between border-b border-black/15 px-3 py-3 text-sm tracking-[0.08em] last:border-0 hover:bg-[#b86b50] hover:text-white"
                          >
                            {year}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.label} className="hidden sm:block first:block">
                    <a
                      href={`/${item.href}`}
                      onClick={(event) => navigateHome(event, item.href)}
                      className={`relative block py-2 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 ${activeNav === item.label ? activeNavClass : "hover:opacity-60"}`}
                      aria-current={
                        activeNav === item.label
                          ? item.label === "Home"
                            ? "page"
                            : "location"
                          : undefined
                      }
                    >
                      {item.label}
                      <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
                    </a>
                  </li>
                ),
              )}
              <li className="relative sm:hidden">
                <details className="group">
                  <summary className="cursor-pointer list-none rounded-full border border-[#171714] px-4 py-2">
                    Menu
                  </summary>
                  <div className="absolute top-12 right-0 z-30 min-w-40 border border-[#171714] bg-[#ebe9e3] p-2 shadow-xl">
                    <p
                      className={`px-3 pt-2 pb-1 text-[0.55rem] ${activeNav === "Lavori" ? activeNavClass : "opacity-50"}`}
                    >
                      Lavori
                    </p>
                    {archiveYears.map((year) => (
                      <a
                        key={year}
                        href={`/lavori#anno-${year}`}
                        onClick={(event) => navigateToArchive(event, year)}
                        className="block border-b border-black/15 px-3 py-2"
                      >
                        {year}
                      </a>
                    ))}
                    {navigation.slice(2).map((item) => (
                      <a
                        key={item.label}
                        href={`/${item.href}`}
                        onClick={(event) => navigateHome(event, item.href)}
                        className={`block border-b border-black/15 px-3 py-3 last:border-0  focus-visible:outline-2 ${activeNav === item.label ? activeNavClass : ""}`}
                        aria-current={activeNav === item.label ? "location" : undefined}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </details>
              </li>
            </ul>
          </nav>
        </header>

        {openedProject ? (
          <ProjectPage project={openedProject} onBack={navigateToArchive} />
        ) : isArchive ? (
          <WorksArchive onNavigate={navigate} />
        ) : (
          <section
            id="lavori"
            className="group relative min-h-[62vh] overflow-hidden"
            aria-labelledby="hero-title"
          >
            <h1 id="hero-title" className="sr-only">
              Progetti di Marta Cornacchia
            </h1>
            <a
              href={`/progetti/${selectedProject.slug}`}
              onClick={(event) => navigate(event, `/progetti/${selectedProject.slug}`)}
              className="absolute inset-0 block overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              aria-label={`Apri il progetto ${selectedProject.title}`}
            >
              <WorkPhoto
                key={selectedIndex}
                src={selectedHomePhoto.image}
                alt={selectedHomePhoto.alt}
                className={`h-full w-full object-cover ${
                  selectedHomePhoto.alignBottom
                    ? "object-bottom"
                    : selectedProject.slug === "memoria-di-virbio"
                      ? "project-image object-[center_40%]"
                    : selectedProject.slug === "pinocchio"
                      ? "project-image object-[center_70%]"
                      : "project-image object-[center_48%] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                }`}
              />
            </a>

            <div className="pointer-events-none absolute right-0 bottom-0 p-5 text-[#f3f0e8] sm:p-9 lg:p-12">
              <button
                type="button"
                onClick={showRandomPhoto}
                className="pointer-events-auto group/button relative flex size-[72px] shrink-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-full border border-white/60 bg-white/5 text-center text-xs font-medium uppercase backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-white hover:bg-[#b86b50] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none sm:size-14 lg:size-14"
                aria-label="Mostra una foto casuale"
              ></button>
            </div>
          </section>
        )}

        <footer
          id="contatti"
          className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 px-4 pt-2 text-[0.62rem] font-medium uppercase tracking-[0.15em] sm:px-9 sm:pt-0 sm:text-[0.68rem]"
        >
          <p>© {new Date().getFullYear()} Marta Cornacchia </p>
          <p className="opacity-50">Tutti i diritti riservati</p>
          <a
            href="mailto:marta.cornacchia3@gmail.com"
            className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 transition-opacity hover:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            marta.cornacchia3@gmail.com
          </a>
        </footer>
      </div>
    </main>
  );
}

function WorkPhoto({
  src,
  alt,
  lazy = false,
  className = "block h-auto w-full",
}: {
  src: string;
  alt: string;
  lazy?: boolean;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <div className="grid h-full min-h-40 w-full place-items-center bg-[#d8d5cd] p-4 text-center text-sm">
        Immagine non disponibile: {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={lazy ? "lazy" : undefined}
      onError={() => setFailedSrc(src)}
    />
  );
}

function ProjectPage({
  project,
  onBack,
}: {
  project: Project;
  onBack: (event: MouseEvent<HTMLAnchorElement>, year: string) => void;
}) {
  return (
    <article className="grid lg:grid-cols-[1.45fr_0.55fr]">
      <div className="flex min-w-0 items-center bg-transparent">
        <WorkPhoto src={project.image} alt={project.alt} />
      </div>

      <div className="flex flex-col justify-between gap-14 p-6 sm:p-10 lg:border-t-0 lg:p-12">
        <div>
          <h1 className="text-4xl leading-[0.95] font-medium tracking-[-0.05em] sm:text-6xl">
            {project.title}
          </h1>
          {project.description && (
            <p className="mt-8 max-w-md text-sm leading-7 opacity-70">{project.description}</p>
          )}
        </div>

        <a
          href={`/lavori#anno-${project.year}`}
          onClick={(event) => onBack(event, project.year)}
          className="group flex w-fit items-center gap-4 text-[0.65rem] font-medium uppercase tracking-[0.16em] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171714] transition-colors group-hover:bg-[#171714] group-hover:text-[#ebe9e3]">
            ←
          </span>
          Torna ai lavori
        </a>
      </div>
    </article>
  );
}

function WorksArchive({
  onNavigate,
}: {
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, destination: string) => void;
}) {
  return (
    <div>
      {archiveYears.map((year) => (
        <section
          key={year}
          id={`anno-${year}`}
          className="scroll-mt-4 p-5 last:border-b-0 sm:p-9 lg:p-12"
          aria-labelledby={`titolo-${year}`}
        >
          <div className="mb-8 flex items-end justify-between border-b border-[#171714] pb-5 sm:mb-12">
            <div>
              <h2
                id={`titolo-${year}`}
                className="text-4xl font-medium tracking-[-0.05em] sm:text-5xl"
              >
                {year}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
            {archive[year].map((work, index) => (
              <article
                key={work.title}
                className={getArchiveCardClass(archive[year].length, index)}
              >
                <a
                  href={`/progetti/${work.slug}`}
                  onClick={(event) => onNavigate(event, `/progetti/${work.slug}`)}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e34b2f]"
                  aria-label={`Apri il progetto ${work.title}`}
                >
                  <WorkPhoto src={work.image} alt={work.alt} lazy />
                  <div className="flex items-start justify-between gap-4 pt-4">
                    <h3 className="text-lg font-medium tracking-[-0.025em] transition-opacity group-hover:opacity-55 sm:text-xl">
                      {work.title}
                    </h3>
                    <span className="pt-1 text-right text-[0.55rem] font-medium uppercase tracking-[0.15em] opacity-50">
                      {work.location}
                    </span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function getArchiveCardClass(total: number, index: number) {
  if (total === 4) {
    return index === 0 || index === 3 ? "md:col-span-7" : "md:col-span-5";
  }

  if (total === 3) {
    return index === 0 ? "md:col-span-12" : "md:col-span-6";
  }

  return "md:col-span-6";
}
