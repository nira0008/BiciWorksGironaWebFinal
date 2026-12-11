import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";

const navItems = [
  ["Workshop Services", "/workshop-services"],
  ["Custom Bikes", "/custom-bikes"],
  ["Social Rides", "/social-rides"],
] as const;

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) window.requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }));
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#f7f6f2]/95 backdrop-blur-md">
      <div className="mx-auto grid h-[72px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-8 lg:px-12">
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map(([label, href]) => <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to={href} key={href}>{label}</NavLink>)}
        </nav>
        <Link to="/" className="col-start-2 block" aria-label="BiciWorks home">
          <img className="h-auto w-[132px] lg:w-[148px]" src="/logos/biciworks/wordmark-black.svg" alt="BiciWorks" />
        </Link>
        <nav className="hidden items-center justify-end gap-7 lg:flex" aria-label="Secondary navigation">
          <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/about">About</NavLink>
          <Link className="nav-link" to="/#contact">Contact</Link>
        </nav>
        <button className="col-start-3 ml-auto flex h-11 w-11 items-center justify-end lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          <span className="relative block h-4 w-6">
            <span className={`absolute left-0 top-1 h-px w-6 bg-current transition ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`absolute bottom-1 left-0 h-px w-6 bg-current transition ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu lg:hidden ${open ? "open" : ""}`}>
        <nav className="flex flex-col px-5 pb-8 pt-4" aria-label="Mobile navigation">
          {[...navItems, ["About", "/about"] as const].map(([label, href], index) => (
            <NavLink className="border-t border-black/10 py-4 text-[22px] font-medium tracking-tight" to={href} key={href}><span className="mr-4 font-mono text-[10px] text-[#8a8882]">0{index + 1}</span>{label}</NavLink>
          ))}
          <Link className="border-y border-black/10 py-4 text-[22px] font-medium tracking-tight" to="/#contact"><span className="mr-4 font-mono text-[10px] text-[#8a8882]">05</span>Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#141414] text-white">
      <div className="site-pad mx-auto grid max-w-[1600px] gap-12 py-16 md:grid-cols-3 md:py-20">
        <div>
          <Link to="/" className="block w-fit">
            <img className="h-auto w-[172px]" src="/logos/biciworks/wordmark-white.svg" alt="BiciWorks" />
          </Link>
          <p className="mt-5 max-w-[260px] text-sm leading-6 text-white/55">Custom Builds, Service &amp; Tuning.<br />Girona, Catalonia.</p>
        </div>
        <nav className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/70">
          {navItems.map(([label, href]) => <Link className="hover:text-white" to={href} key={href}>{label}</Link>)}
          <Link className="hover:text-white" to="/about">About</Link><Link className="hover:text-white" to="/#contact">Contact</Link>
          <a className="hover:text-white" href="https://www.instagram.com/biciworksgirona/" target="_blank" rel="noreferrer">@biciworksgirona</a>
        </nav>
        <div className="md:text-right">
          <a className="inline-flex rounded-full border border-white/20 px-4 py-2 font-mono text-[11px] tracking-wide text-white/80 transition hover:border-[#e09f3e] hover:text-white" href="https://maps.google.com/?q=Carrer+Gaspar+i+Casal+2+Girona" target="_blank" rel="noreferrer"><span className="mr-2 text-[#e09f3e]">★</span> 5.0 on Google</a>
        </div>
      </div>
      <div className="site-pad mx-auto flex max-w-[1600px] justify-between border-t border-white/10 py-5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/35"><span>Girona / 41.9794° N</span><span>© {new Date().getFullYear()}</span></div>
    </footer>
  );
}

export function SiteLayout() {
  return <><ScrollManager /><Header /><main><Outlet /></main><Footer /></>;
}
