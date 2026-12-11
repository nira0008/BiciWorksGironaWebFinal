import { FormEvent, useState } from "react";
import { Link } from "react-router";

const partners = ["ARGONAUT", "BELLE CYCLES", "PIVOT", "FIFTYONE", "ENVE", "CERAMICSPEED", "CAST", "HOPE"];

function ArrowLink({ to, children }: { to: string; children: React.ReactNode }) {
  return <Link className="arrow-link" to={to}>{children}<span aria-hidden="true">→</span></Link>;
}

function Newsletter() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent) => { event.preventDefault(); setSent(true); };
  return (
    <section className="border-y border-[rgba(20,20,20,.15)] bg-white">
      <div className="site-pad mx-auto grid max-w-[1600px] gap-7 py-12 md:grid-cols-2 md:items-end md:py-16">
        <div>
          <p className="eyebrow">Community / Girona</p>
          <h2 className="mt-4 text-4xl tracking-[-0.045em] md:text-5xl">Ride with us</h2>
          <p className="mt-4 max-w-xl text-[#5a5a5a]">Join the email list for monthly social ride dates and occasional news from the workshop.</p>
        </div>
        <form className="flex max-w-xl md:ml-auto md:w-full" onSubmit={submit}>
          <label className="sr-only" htmlFor="email">Email address</label>
          <input className="min-w-0 flex-1 border-b border-[#141414] bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#777]" type="email" id="email" placeholder={sent ? "You’re on the list. See you out there." : "Email address"} required disabled={sent} />
          <button className="border-b border-[#141414] bg-[#141414] px-6 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition hover:bg-[#e09f3e] disabled:bg-[#e09f3e]" disabled={sent}>{sent ? "Thank you" : "Sign up"}</button>
        </form>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="site-pad scroll-mt-24 bg-[#f7f6f2] py-20 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-9 flex items-end justify-between">
          <div><p className="eyebrow">Contact / Location</p><h2 className="mt-4 text-4xl tracking-[-0.045em] md:text-6xl">Visit the workshop</h2></div>
          <span className="hidden font-mono text-[10px] uppercase tracking-[.14em] text-[#777] md:block">Girona old town</span>
        </div>
        <div className="overflow-hidden border border-[rgba(20,20,20,.15)] bg-white lg:grid lg:grid-cols-2">
          <div className="min-h-[340px] bg-[#deddd8] lg:min-h-[540px]">
            <iframe title="Map to BiciWorks Girona" className="h-full min-h-[340px] w-full grayscale-[85%] lg:min-h-[540px]" src="https://maps.google.com/maps?q=Carrer%20Gaspar%20i%20Casal%2C%202%2C%2017001%20Girona&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" />
          </div>
          <div className="flex flex-col justify-between p-7 md:p-12 lg:p-14">
            <div>
              <p className="eyebrow text-[#e09f3e]">Open weekdays</p>
              <h3 className="mt-7 text-3xl tracking-[-0.035em] md:text-4xl">BiciWorks Girona</h3>
              <div className="mt-8 grid gap-7 text-sm leading-6 text-[#5a5a5a] sm:grid-cols-2">
                <div><p className="contact-label">Find us</p><p>Carrer Gaspar i Casal, 2<br />17001 Girona, Catalonia</p></div>
                <div><p className="contact-label">Opening hours</p><p>Mon–Fri: 9:00 – 17:00<br />Sat–Sun: Closed</p></div>
                <div><p className="contact-label">Call / WhatsApp</p><a className="hover:text-black" href="tel:+34672983785">+34 672 983 785</a></div>
                <div><p className="contact-label">Email</p><a className="break-all hover:text-black" href="mailto:biciworksgirona@gmail.com">biciworksgirona@gmail.com</a></div>
              </div>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <a className="contact-button" href="https://wa.me/34672983785" target="_blank" rel="noreferrer">WhatsApp</a><a className="contact-button" href="tel:+34672983785">Call</a><a className="contact-button" href="mailto:biciworksgirona@gmail.com">Email</a><a className="contact-button" href="https://maps.google.com/?q=Carrer+Gaspar+i+Casal+2+Girona" target="_blank" rel="noreferrer">Google Maps</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <section className="relative mt-[72px] min-h-[85svh] overflow-hidden border-b border-[rgba(20,20,20,.15)] bg-[#deddd8]">
        <img className="absolute inset-0 h-full w-full object-cover object-center" src="/images/biciworks-argonaut-27.jpg" alt="Mechanic working on an Argonaut gravel bike in the BiciWorks workshop" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(247,246,242,.36)_0%,rgba(247,246,242,.14)_35%,rgba(247,246,242,0)_55%)]" />
        <div className="site-pad relative mx-auto flex min-h-[85svh] max-w-[1600px] flex-col justify-end pb-9 pt-24 text-[#141414] md:pb-12">
          <p className="eyebrow mb-5 text-black/65">Girona, Catalonia <span className="ml-3 text-[#9a6a23]">41.9794° N</span></p>
          <h1 className="max-w-[720px] text-[clamp(3.25rem,6.5vw,7rem)] font-medium leading-[.9] tracking-[-0.06em]">Bike workshop<br />in Girona.</h1>
          <div className="mt-7 flex max-w-3xl flex-col gap-6 border-t border-black/30 pt-5 md:flex-row md:items-end md:justify-between">
            <p className="max-w-lg text-sm leading-6 text-black/75 md:text-base">Custom builds, service, and tuning. From quick fixes to full rebuilds, we keep Girona riding.</p>
            <a href="#contact" className="button-dark shrink-0">Contact the workshop <span>↘</span></a>
          </div>
        </div>
      </section>
      <section className="site-pad border-b border-[rgba(20,20,20,.15)] bg-[#f7f6f2]">
        <div className="mx-auto max-w-[1600px] py-9 md:flex md:items-center md:gap-12">
          <p className="eyebrow mb-6 whitespace-nowrap md:mb-0">Selected partners</p>
          <div className="grid flex-1 grid-cols-2 items-center gap-x-7 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
            {partners.map((partner, index) => <span className={`text-center text-[12px] font-bold tracking-[-.03em] ${index % 3 === 1 ? "font-serif italic" : ""}`} key={partner}>{partner}</span>)}
          </div>
        </div>
      </section>
      <section className="site-pad bg-[#f7f6f2] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-2 md:gap-5">
          <article>
            <p className="eyebrow mb-4 border-t border-[rgba(20,20,20,.15)] pt-4">01 / Custom builds</p>
            <div className="image-frame aspect-[3/2] overflow-hidden bg-[#ddd]"><img className="h-full w-full object-cover transition duration-700 hover:scale-[1.015]" src="/images/biciworks-argonaut-29.jpg" alt="Mechanic seen through the BiciWorks workshop window lettering" /></div>
            <div className="mt-6 grid gap-4 xl:grid-cols-[1fr_1.1fr]"><h2 className="text-3xl tracking-[-0.04em] md:text-4xl">Custom Builds</h2><div><p className="text-sm leading-6 text-[#5a5a5a]">Have a dream build in mind? We put together one-of-a-kind road, gravel, and MTB setups from the frame up.</p><ArrowLink to="/custom-bikes">Explore custom builds</ArrowLink></div></div>
          </article>
          <article className="md:pt-24">
            <p className="eyebrow mb-4 border-t border-[rgba(20,20,20,.15)] pt-4">02 / Service &amp; tuning</p>
            <div className="image-frame aspect-[3/2] overflow-hidden bg-[#222]"><img className="h-full w-full object-cover transition duration-700 hover:scale-[1.015]" src="/images/biciworks-brake-service.jpg" alt="Mechanic bleeding bicycle brakes in black and white" /></div>
            <div className="mt-6 grid gap-4 xl:grid-cols-[1fr_1.1fr]"><h2 className="text-3xl tracking-[-0.04em] md:text-4xl">Service &amp; Tuning</h2><div><p className="text-sm leading-6 text-[#5a5a5a]">Quick fixes, full overhauls, custom wheel building, and travel prep across all disciplines.</p><ArrowLink to="/workshop-services">Workshop services</ArrowLink></div></div>
          </article>
        </div>
      </section>
      <Newsletter /><Contact />
    </>
  );
}

type InnerPageProps = { eyebrow: string; title: string; intro: string; image: string; items: [string, string][] };

export function InnerPage({ eyebrow, title, intro, image, items }: InnerPageProps) {
  return (
    <div className="mt-[72px] bg-[#f7f6f2]">
      <section className="site-pad mx-auto max-w-[1600px] pb-16 pt-20 md:pb-24 md:pt-32">
        <p className="eyebrow">{eyebrow}</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:items-end"><h1 className="max-w-3xl text-[clamp(3.5rem,7vw,7.5rem)] leading-[.92] tracking-[-0.06em]">{title}</h1><p className="max-w-xl text-lg leading-8 text-[#5a5a5a] md:ml-auto">{intro}</p></div>
      </section>
      <div className="site-pad mx-auto max-w-[1600px]"><img className="h-[55vh] min-h-[440px] w-full object-cover" src={image} alt="" /></div>
      <section className="site-pad mx-auto grid max-w-[1600px] gap-10 py-20 md:grid-cols-3 md:py-28">
        {items.map(([title, copy], index) => <article className="border-t border-black/20 pt-5" key={title}><p className="font-mono text-[10px] text-[#9a6a23]">0{index + 1}</p><h2 className="mt-8 text-2xl tracking-[-0.03em]">{title}</h2><p className="mt-4 max-w-sm text-sm leading-6 text-[#5a5a5a]">{copy}</p></article>)}
      </section>
      <section className="site-pad bg-white py-16 md:py-20"><div className="mx-auto flex max-w-[1600px] flex-col gap-6 md:flex-row md:items-center md:justify-between"><h2 className="text-3xl tracking-[-0.04em] md:text-5xl">Start a conversation.</h2><Link className="button-dark" to="/#contact">Contact the workshop <span>→</span></Link></div></section>
    </div>
  );
}
