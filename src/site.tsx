import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useMatches, useNavigationType } from "react-router";
import { workshopContact } from "./contact";
import blackWordmark from "../public/logos/biciworks/wordmark-black.svg?raw";

const footerLinks = [
  ["Workshop Services", "/workshop-services"],
  ["Custom Bikes", "/custom-bikes"],
  ["Social Rides", "/social-rides"],
] as const;

const primaryLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

const navClass = ({ isActive }: { isActive: boolean }) =>
  `nav-link inline-flex min-h-11 items-center after:bottom-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 ${isActive ? "active" : ""}`;

function RouteChange() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const matches = useMatches();
  const metadata = matches.at(-1)?.handle as { title: string; description: string } | undefined;
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    if (!metadata) return;
    document.title = metadata.title;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.append(description);
    }
    description.content = metadata.description;
  }, [metadata]);

  useEffect(() => {
    if (previousPath.current !== location.pathname && navigationType !== "POP" && !location.hash) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
    previousPath.current = location.pathname;
  }, [location, navigationType]);

  return null;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const dismiss = () => setOpen(false);
    const onOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) dismiss();
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      menuButton.current?.focus({ preventScroll: true });
      dismiss();
    };
    desktop.addEventListener("change", dismiss);
    document.addEventListener("pointerdown", onOutsidePress);
    document.addEventListener("keydown", onEscape);
    return () => {
      desktop.removeEventListener("change", dismiss);
      document.removeEventListener("pointerdown", onOutsidePress);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  function closeDrawer() {
    if (open) menuButton.current?.focus({ preventScroll: true });
    setOpen(false);
  }

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#f7f6f2]/95 backdrop-blur-md">
      <div className="mx-auto grid h-[72px] max-w-[1600px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-5 md:px-8 lg:px-12">
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {primaryLinks.slice(0, 2).map(([label, href]) => <NavLink className={navClass} end to={href} key={href}>{label}</NavLink>)}
        </nav>
        <Link to="/" className="col-start-2 flex min-h-11 items-center focus-visible:outline-2 focus-visible:outline-offset-2" aria-label="BiciWorks home" onClick={closeDrawer}>
          <span aria-hidden="true" className="block w-[132px] lg:w-[148px] [&>svg]:block [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: blackWordmark.replace(/<\?xml[^?]*\?>/, "") }} />
        </Link>
        <nav className="hidden items-center justify-end gap-7 lg:flex" aria-label="Secondary navigation">
          <NavLink className={navClass} to="/contact">Contact</NavLink>
          <a className={navClass({ isActive: false })} href={workshopContact.phoneHref}>Call</a>
        </nav>
        <button ref={menuButton} type="button" className="col-start-3 ml-auto flex h-11 w-11 items-center justify-end focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          <span className="relative block h-4 w-6">
            <span className={`absolute left-0 top-1 h-px w-6 bg-current transition ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`absolute bottom-1 left-0 h-px w-6 bg-current transition ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      <div id="mobile-menu" inert={!open} className={`mobile-menu lg:hidden ${open ? "open" : ""}`}>
        <nav className="flex flex-col px-5 pb-8 pt-4" aria-label="Mobile navigation" onClick={(event) => {
          if ((event.target as Element).closest("a")) closeDrawer();
        }}>
          {primaryLinks.map(([label, href], index) => (
            <NavLink className="border-t border-black/10 py-4 text-[22px] font-medium tracking-tight focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current=page]:underline aria-[current=page]:decoration-[#9a6a23] aria-[current=page]:underline-offset-4" end to={href} key={href}><span aria-hidden="true" className="mr-4 font-mono text-xs text-[#5a5a5a]">0{index + 1}</span>{label}</NavLink>
          ))}
          <a className="border-y border-black/10 py-4 text-[22px] font-medium tracking-tight focus-visible:outline-2 focus-visible:-outline-offset-2" href={workshopContact.phoneHref}><span aria-hidden="true" className="mr-4 font-mono text-xs text-[#5a5a5a]">04</span>Call</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#141414] text-white">
      <div className="site-pad mx-auto grid max-w-[1600px] gap-8 py-12 md:grid-cols-[1fr_1.3fr] md:py-16 lg:grid-cols-3 lg:gap-12 lg:py-20">
        <div>
          <Link to="/" className="flex min-h-11 w-fit items-center" aria-label="BiciWorks home">
            <img className="h-auto w-[172px]" src="/logos/biciworks/wordmark-white.svg" width={172} height={24} loading="lazy" decoding="async" alt="BiciWorks" />
          </Link>
          <p className="mt-5 max-w-[260px] text-sm leading-6 text-white/55">Custom Builds, Service &amp; Tuning.<br />{workshopContact.city}, {workshopContact.region}.</p>
        </div>
        <nav className="grid grid-cols-2 gap-x-4 text-sm text-white/70 [&>a]:flex [&>a]:min-h-11 [&>a]:items-center" aria-label="Footer navigation">
          {footerLinks.map(([label, href]) => <Link className="hover:text-white" to={href} key={href}>{label}</Link>)}
          <Link className="hover:text-white" to="/about">About</Link><Link className="hover:text-white" to="/contact">Contact</Link>
          <a className="break-all hover:text-white" href={workshopContact.instagramUrl} target="_blank" rel="noreferrer">{workshopContact.instagramHandle}</a>
        </nav>
        <div className="lg:text-right">
          <a className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 py-2 font-mono text-xs tracking-wide text-white/80 transition hover:border-[#e09f3e] hover:text-white" href={workshopContact.mapsUrl} target="_blank" rel="noreferrer"><span className="mr-2 text-[#e09f3e]">★</span> 5.0 on Google</a>
        </div>
      </div>
      <div className="site-pad mx-auto flex max-w-[1600px] flex-wrap justify-between gap-2 border-t border-white/10 py-5 font-mono text-xs uppercase tracking-[0.14em] text-white/65"><span>{workshopContact.city} / 41.9794° N</span><span>© {new Date().getFullYear()}</span></div>
    </footer>
  );
}

export function SiteLayout() {
  return (
    <>
      <RouteChange />
      <ScrollRestoration />
      <a
        className="fixed left-4 top-3 z-[60] flex min-h-11 items-center bg-white px-4 [&:not(:focus)]:sr-only"
        href="#main-content"
        onClick={(event) => {
          const main = document.getElementById("main-content");
          if (!main) return;
          event.preventDefault();
          main.focus({ preventScroll: true });
          window.scrollTo(0, 0);
        }}
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="focus:outline-none"><Outlet /></main>
      <Footer />
    </>
  );
}
