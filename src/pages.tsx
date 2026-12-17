import type { FormEvent } from "react";
import { Link } from "react-router";
import { workshopContact as contact } from "./contact";

function ArrowLink({ to, children }: { to: string; children: React.ReactNode }) {
  return <Link className="arrow-link min-h-11 text-sm focus-visible:outline-2 focus-visible:outline-offset-2" to={to}>{children}<span aria-hidden="true">→</span></Link>;
}

function RideInstagramLink() {
  return (
    <a className="button-dark max-w-full focus-visible:outline-2 focus-visible:outline-offset-2" href={contact.instagramUrl} target="_blank" rel="noreferrer">
      Follow our rides on Instagram <span aria-hidden="true">↗</span>
    </a>
  );
}

function HomeCommunity() {
  return (
    <section aria-labelledby="home-community-title" className="site-pad border-y border-black/10 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1600px]">
        <p className="eyebrow mb-5">Community / {contact.city}</p>
        <img className="h-auto w-full bg-[#deddd8]" src="/images/home-sunday-ride.webp" width={2048} height={1365} loading="lazy" decoding="async" alt="A group of cyclists sharing food and drinks outdoors after a Sunday ride" />
        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 lg:items-end">
          <div>
            <h2 id="home-community-title" className="text-3xl leading-tight tracking-[-0.04em] md:text-4xl">Every Sunday ride starts with a good cup of coffee.</h2>
            <p className="mt-3 font-display text-3xl font-medium leading-tight tracking-[-0.04em] md:text-4xl">Every Sunday session ends with a good craft beer!</p>
          </div>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-3 md:justify-self-end">
            <ArrowLink to="/social-rides">Social rides</ArrowLink>
            <RideInstagramLink />
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeContactStrip() {
  return (
    <section id="contact" aria-labelledby="home-contact-title" className="site-pad scroll-mt-24 bg-[#f7f6f2] py-8 md:py-10">
      <div className="mx-auto grid max-w-[1600px] gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-center">
        <div>
          <h2 id="home-contact-title" className="eyebrow">Find us</h2>
          <p className="mt-2 text-sm leading-6 text-[#5a5a5a]">{contact.street}<br />{contact.postalCode} {contact.city}</p>
        </div>
        <div>
          <p className="eyebrow">Opening hours</p>
          <p className="mt-2 text-sm leading-6 text-[#5a5a5a]">{contact.openingHours.map((hours) => <span className="block" key={hours}>{hours}</span>)}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:col-span-2 sm:max-w-xs lg:col-span-1">
          <a className="contact-button min-w-24 text-sm focus-visible:outline-2 focus-visible:outline-offset-2" href={contact.phoneHref}>Call</a>
          <a className="contact-button min-w-24 text-sm focus-visible:outline-2 focus-visible:outline-offset-2" href={contact.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

const enquiryFields = [
  { name: "name", label: "Name", maxLength: 100 },
  { name: "riding-style", label: "Riding style", maxLength: 100 },
  { name: "message", label: "What can I help you with?", maxLength: 1500 },
] as const;

const enquiryFieldClass = "min-h-12 w-full border border-black/40 bg-white px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-2";

function openWhatsApp(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const values = enquiryFields.map(({ name }) => String(data.get(name) ?? "").trim());
  const missing = values.findIndex((value) => !value);
  if (missing !== -1) {
    const field = form.elements.namedItem(enquiryFields[missing].name);
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      field.setCustomValidity("Please fill in this field.");
      field.focus();
      field.reportValidity();
    }
    return;
  }
  const [name, ridingStyle, message] = values;
  const draft = `Hi Rasmus,\n\nName: ${name}\nRiding style: ${ridingStyle}\n\nWhat can I help you with?\n${message}`;
  window.open(`${contact.whatsappUrl}?text=${encodeURIComponent(draft)}`, "_blank", "noopener,noreferrer");
}

export function ContactPage() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${contact.street}, ${contact.postalCode} ${contact.city}`)}`;

  return (
    <div className="mt-[72px] bg-[#f7f6f2]">
      <header id="contact" className="site-pad scroll-mt-24 border-b border-black/15 py-16 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <h1 className="text-balance text-[clamp(3rem,6.8vw,7.75rem)] leading-[.95] tracking-[-0.06em]">Get in touch</h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-[#5a5a5a] md:text-lg md:leading-8">
            Whether you&apos;ve got your new dream-build brewing, a bike that&apos;s giving you trouble or just want to bounce an idea around, I&apos;m always up for a chat.
          </p>
        </div>
      </header>

      <div className="site-pad bg-white">
        <div className="mx-auto grid max-w-[1280px] divide-y divide-black/15 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <section aria-labelledby="contact-details-title" className="min-w-0 py-12 md:py-16 lg:pr-12">
            <h2 id="contact-details-title" className="text-3xl tracking-[-0.035em] md:text-4xl">Drop by or reach out</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#5a5a5a]">
              Rain or shine, I&apos;m in the shop from 9–5. Coffee&apos;s on, so swing by for a chat. Not in Girona? Give me a call or drop me a message on WhatsApp.
            </p>
            <dl className="mt-8 grid gap-6 border-t border-black/15 pt-6 text-sm leading-6 text-[#5a5a5a] sm:grid-cols-2">
              <div><dt className="contact-label text-sm">Find us</dt><dd>{contact.name}<br />{contact.street}<br />{contact.postalCode} {contact.city}, {contact.region}</dd></div>
              <div><dt className="contact-label text-sm">Opening hours</dt><dd>{contact.openingHours.map((hours) => <span className="block" key={hours}>{hours}</span>)}</dd></div>
              <div><dt className="contact-label text-sm">Phone</dt><dd><a className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={contact.phoneHref}>{contact.phoneDisplay}</a></dd></div>
              <div><dt className="contact-label text-sm">Email</dt><dd><a className="inline-flex min-h-11 max-w-full items-center underline-offset-4 hover:underline" href={contact.emailHref}><span className="wrap-anywhere">{contact.email}</span></a></dd></div>
            </dl>
            <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <a className="contact-button text-sm focus-visible:outline-2 focus-visible:outline-offset-2" href={contact.phoneHref}>Call</a>
              <a className="contact-button text-sm focus-visible:outline-2 focus-visible:outline-offset-2" href={contact.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="contact-button text-sm focus-visible:outline-2 focus-visible:outline-offset-2" href={contact.emailHref}>Email</a>
              <a className="contact-button text-sm focus-visible:outline-2 focus-visible:outline-offset-2" href={contact.mapsUrl} target="_blank" rel="noreferrer">Google Maps</a>
            </div>
          </section>

          <section aria-labelledby="contact-enquiry-title" className="min-w-0 py-12 md:py-16 lg:pl-12">
            <h2 id="contact-enquiry-title" className="text-3xl tracking-[-0.035em] md:text-4xl">Send a message</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#5a5a5a]">
              Tell me a little about what you&apos;re looking for, what kind of riding you do or what you&apos;ve got in mind. We can take it from there and figure things out together. I love talking bikes, sharing ideas and finding solutions to whatever comes through the workshop door.
            </p>
            <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={openWhatsApp}>
              {enquiryFields.map(({ name, label, maxLength }) => {
                const long = name === "message";
                const id = `enquiry-${name}`;
                const clearError = (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => event.currentTarget.setCustomValidity("");
                return (
                  <div className={long ? "min-w-0 sm:col-span-2" : "min-w-0"} key={name}>
                    <label className="mb-2 block font-mono text-sm" htmlFor={id}>{label}</label>
                    {long
                      ? <textarea className={`${enquiryFieldClass} block min-h-32 resize-y`} id={id} name={name} required maxLength={maxLength} onInput={clearError} />
                      : <input className={enquiryFieldClass} id={id} name={name} type="text" enterKeyHint="next" autoComplete={name === "name" ? "name" : undefined} required maxLength={maxLength} onInput={clearError} />}
                  </div>
                );
              })}
              <div className="sm:col-span-2">
                <button className="button-dark max-w-full text-sm focus-visible:outline-2 focus-visible:outline-offset-2 max-sm:w-full" type="submit" aria-describedby="whatsapp-note">
                  Open in WhatsApp <span aria-hidden="true">↗</span>
                </button>
                <p id="whatsapp-note" className="mt-3 text-sm leading-6 text-[#5a5a5a]">You&apos;ll review and send your message in WhatsApp. Nothing is sent from this site.</p>
              </div>
            </form>
          </section>
        </div>
      </div>

      <section aria-labelledby="contact-map-title" className="site-pad border-t border-black/15 py-12 md:py-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4">
            <h2 id="contact-map-title" className="text-2xl tracking-[-0.035em] md:text-3xl">Find the workshop</h2>
            <a className="arrow-link mt-0 min-h-11 text-sm focus-visible:outline-2 focus-visible:outline-offset-2" href={directionsUrl} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a>
          </div>
          <iframe title={`Map to ${contact.name}`} className="block h-[340px] w-full border border-black/15 bg-[#deddd8] grayscale-[85%] md:h-[440px]" src={contact.mapEmbedUrl} loading="lazy" />
        </div>
      </section>
    </div>
  );
}

export function HomePage() {
  return (
    <>
      <section aria-labelledby="home-hero-title" className="relative mt-[72px] overflow-hidden bg-[#1b1b1b]">
        <img
          className="block aspect-[4/3] w-full object-cover object-[56%_center] sm:aspect-[2/1] sm:object-[center_24%] lg:absolute lg:inset-0 lg:h-full lg:object-[center_18%]"
          src="/images/home-rasmus-1280.webp"
          srcSet="/images/home-rasmus-768.webp 768w, /images/home-rasmus-1280.webp 1280w, /images/home-rasmus-2048.webp 2048w"
          sizes="100vw"
          width={2048}
          height={1151}
          fetchPriority="high"
          alt="Rasmus sitting at the BiciWorks workshop bench, holding a cup of coffee"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(10,10,10,.78)_0%,rgba(10,10,10,.68)_35%,rgba(10,10,10,.15)_49%,transparent_57%)] lg:block" />
        <div className="site-pad relative mx-auto flex max-w-[1600px] flex-col justify-center py-8 text-white md:py-10 lg:min-h-[calc(100svh-72px)] lg:py-12">
          <div className="max-w-[34rem] lg:w-[38vw]">
            <p className="eyebrow text-white/85">Girona, Catalonia <span className="ml-3 text-[#e09f3e]">41.9794° N</span></p>
            <h1 id="home-hero-title" className="mt-5 text-balance text-[clamp(1.875rem,3.4vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.045em] lg:mt-7">
              I&apos;m Rasmus, and this is where I spend most of my time building, fixing and fine-tuning bikes.
            </h1>
            <div className="mt-6 border-t border-white/30 pt-5">
              <p className="max-w-[26rem] text-base leading-7 text-white/90">Come by, tell me what you&apos;ve got in mind and let&apos;s figure it out over a coffee.</p>
              <a href={contact.phoneHref} className="button-light mt-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Give me a call <span aria-hidden="true">↘</span></a>
              <p className="mt-4 text-sm leading-6 text-white/90">Or better yet, <Link to="/contact" className="underline decoration-white/60 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">swing by the workshop</Link>. Coffee&apos;s always on.</p>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="home-builds-title" className="relative bg-[#f7f6f2]">
        <img className="block aspect-[3/2] w-full bg-[#deddd8] object-cover lg:absolute lg:inset-0 lg:h-full lg:object-[center_50%]" src="/images/biciworks-argonaut-27.jpg" width={3000} height={2000} loading="lazy" decoding="async" alt="Rasmus working on a custom Argonaut bike in the BiciWorks workshop" />
        <div className="site-pad relative mx-auto flex max-w-[1600px] items-center py-10 lg:min-h-[clamp(28rem,48vw,48rem)] lg:py-16">
          <div className="max-w-sm lg:w-[26vw]">
            <p className="eyebrow">Custom Builds</p>
            <h2 id="home-builds-title" className="mt-4 text-balance text-3xl leading-tight tracking-[-0.04em] lg:text-4xl xl:text-5xl">Every custom build starts with a good cup of coffee.</h2>
            <div className="mt-2 flex flex-col items-start">
              <ArrowLink to="/custom-bikes">Explore custom builds</ArrowLink>
              <Link to="/workshop-services" className="inline-flex min-h-11 items-center text-sm text-[#141414] underline decoration-black/30 underline-offset-4 hover:decoration-black focus-visible:outline-2 focus-visible:outline-offset-2">Workshop Services <span className="ml-2" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="home-rasmus-title" className="site-pad border-t border-black/10 bg-[#f7f6f2] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1600px] items-center gap-8 md:grid-cols-2 lg:gap-16">
          <img className="aspect-[3/2] w-full bg-[#222] object-cover" src="/images/biciworks-brake-service.jpg" width={4944} height={3296} loading="lazy" decoding="async" alt="Black-and-white motion photograph of Rasmus working beside a bike in the workshop" />
          <div>
            <h2 id="home-rasmus-title" className="text-4xl tracking-[-0.045em] md:text-5xl">Meet Rasmus</h2>
            <p className="mt-4 text-base leading-7 text-[#5a5a5a]">Professional mechanic since 2013. Danish roots, Girona workshop.</p>
            <ArrowLink to="/about">Read my story</ArrowLink>
          </div>
        </div>
      </section>
      <HomeCommunity />
      <HomeContactStrip />
    </>
  );
}

const servicePillars = [
  {
    tag: "01 / Quick fixes & travel prep",
    copy: "Brake bleeds, electronic shifting setup, tubeless tyres, and bike box packing or assembly when you fly into Girona.",
  },
  {
    tag: "02 / Full service, tuning & wheel building",
    copy: "Complete strip-downs, bearing replacements, CeramicSpeed upgrades, and hand-built wheels tailored to how and where you ride.",
  },
  {
    tag: "03 / Workshop shelf & coffee",
    copy: "Tyres, tubes, sealant, and ride nutrition in stock, plus filter coffee on the counter and cold Dos Kiwis beer in the fridge.",
  },
];

export function WorkshopServicesPage() {
  return (
    <div className="mt-[72px] bg-[#f7f6f2]">
      <header className="site-pad border-b border-[rgba(20,20,20,.15)]">
        <div className="mx-auto max-w-[1600px] pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="eyebrow text-[#9a6a23]">+ Service &amp; Tuning</p>
          <h1 className="mt-6 text-balance text-[clamp(2.75rem,8vw,8.75rem)] leading-[.98] tracking-[-0.06em] md:mt-10">
            Workshop Services
          </h1>
          <div className="mt-8 grid gap-5 border-t border-[rgba(20,20,20,.15)] pt-6 md:mt-12 md:grid-cols-2 md:gap-12">
            <h2 className="max-w-lg text-balance text-2xl leading-tight tracking-[-0.035em] md:text-4xl">
              Every bike gets the same attention.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-[#5a5a5a] md:ml-auto md:text-lg md:leading-8">
              Whether you need a quick fix before heading into the hills, drivetrain tuning for technical trails, or a complete winter rebuild, we take the time to get every detail right.
            </p>
          </div>
        </div>
      </header>

      <section className="site-pad border-b border-[rgba(20,20,20,.15)]">
        <div className="mx-auto grid max-w-[1600px] md:grid-cols-3 md:divide-x md:divide-[rgba(20,20,20,.15)]">
          {servicePillars.map(({ tag, copy }) => (
            <article
              className="border-b border-[rgba(20,20,20,.15)] py-7 last:border-b-0 md:border-b-0 md:px-5 md:py-12 md:first:pl-0 md:last:pr-0 lg:px-8"
              key={tag}
            >
              <p className="eyebrow md:min-h-14">{tag}</p>
              <p className="mt-3 max-w-md text-sm leading-7 text-[#5a5a5a] md:mt-4">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-pad py-20 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-7 flex items-end justify-between border-b border-[rgba(20,20,20,.15)] pb-4">
            <p className="eyebrow">Workshop / In practice</p>
            <p className="hidden font-mono text-xs uppercase tracking-[.14em] text-[#5a5a5a] sm:block">Girona · 2025</p>
          </div>
          <div className="grid gap-px bg-[rgba(20,20,20,.15)] lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]">
            <figure className="relative aspect-[3/2] overflow-hidden bg-[#deddd8] lg:aspect-auto">
              <img
                className="absolute inset-0 h-full w-full object-cover object-[55%_center]"
                src="/images/workshop-wheel-truing.jpg"
                loading="lazy" decoding="async"
                alt="Mechanic truing an ENVE wheel at the workshop bench"
              />
            </figure>
            <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-1">
              <figure className="relative aspect-[3/2] overflow-hidden bg-[#deddd8] sm:aspect-square lg:aspect-[3/2]">
                <img
                  className="absolute inset-0 h-full w-full object-cover"
                  src="/images/workshop-motion.jpg"
                  loading="lazy" decoding="async"
                  alt="Bicycle moving in a workstand in black and white"
                />
              </figure>
              <figure className="relative aspect-[2/3] overflow-hidden bg-[#deddd8] sm:aspect-square lg:aspect-[4/5]">
                <img
                  className="absolute inset-0 h-full w-full object-cover object-[50%_65%]"
                  src="/images/workshop-bikepacking.jpg"
                  loading="lazy" decoding="async"
                  alt="Front suspension and bikepacking setup detail"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="site-pad border-t border-[rgba(20,20,20,.15)] bg-white py-14 md:py-20">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-[#9a6a23]">Workshop contact</p>
            <h2 className="mt-5 text-3xl tracking-[-0.045em] md:text-5xl">Need a hand with your bike?</h2>
            <p className="mt-4 text-sm leading-6 text-[#5a5a5a] md:text-base">
              Swing by {contact.street} or send a message on WhatsApp.
            </p>
          </div>
          <a className="button-dark shrink-0" href={contact.whatsappUrl} target="_blank" rel="noreferrer">
            Message on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}

const customPartners = [
  "Argonaut",
  "Belle Cycles",
  "Pivot",
  "FiftyOne",
  "ENVE",
  "CeramicSpeed",
  "Rizzo",
  "Industry Nine",
  "Hope",
  "Cast",
];

export function CustomBikesPage() {
  return (
    <div className="mt-[72px] bg-[#f7f6f2]">
      <header className="site-pad border-b border-[rgba(20,20,20,.15)]">
        <div className="mx-auto max-w-[1600px] pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="eyebrow text-[#9a6a23]">+ Custom Builds</p>
          <h1 className="mt-6 text-balance text-[clamp(2.75rem,8vw,8.75rem)] leading-[.98] tracking-[-0.06em] md:mt-10">
            Custom Bikes
          </h1>
          <div className="mt-8 grid gap-5 border-t border-[rgba(20,20,20,.15)] pt-6 md:mt-12 md:grid-cols-[.8fr_1.2fr] md:gap-10 lg:gap-16">
            <h2 className="max-w-lg text-balance text-2xl leading-tight tracking-[-0.035em] md:text-4xl">
              Dream builds, done properly.
            </h2>
            <p className="max-w-3xl text-base leading-7 text-[#5a5a5a] md:ml-auto md:text-lg md:leading-8">
              If you have a specific build in mind, Rasmus is the guy to talk to. Every custom bike starts with a proper conversation in the workshop about how and where you ride, the geometry you need, and the feel you are after. We work with Argonaut, Belle Cycles, Pivot, FiftyOne, ENVE, CeramicSpeed, Rizzo, Industry Nine, Hope, Cast, and other select framebuilders and component makers, and we are always open to sourcing the exact frame or parts you want. Everything is put together from the bare frame up on our stand in Girona.
            </p>
          </div>
        </div>
      </header>

      <section className="site-pad py-14 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow mb-6">Frame &amp; Component Partners</p>
          <div className="grid grid-cols-2 border-l border-t border-[rgba(20,20,20,.15)] sm:grid-cols-3 lg:grid-cols-5">
            {customPartners.map((partner, index) => (
              <div
                className="flex min-h-20 items-center justify-center border-b border-r border-[rgba(20,20,20,.15)] px-3 text-center md:min-h-24 md:px-4"
                key={partner}
              >
                <span className={`text-[15px] font-semibold tracking-[-.025em] md:text-lg ${index === 1 || index === 5 ? "font-serif italic" : ""}`}>
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-pad border-t border-[rgba(20,20,20,.15)] py-20 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-7 flex items-end justify-between border-b border-[rgba(20,20,20,.15)] pb-4">
            <p className="eyebrow">One bike / Built in Girona</p>
            <p className="hidden font-mono text-xs uppercase tracking-[.14em] text-[#5a5a5a] sm:block">Argonaut · Custom gravel</p>
          </div>
          <figure className="aspect-[3/2] overflow-hidden bg-[#deddd8]">
            <img
              className="h-full w-full object-cover"
              src="/images/custom-argonaut-girona.jpg"
              loading="lazy" decoding="async"
              alt="Custom Argonaut gravel bike against a Girona graffiti wall"
            />
          </figure>
          <div className="mt-px grid gap-px bg-[rgba(20,20,20,.15)] md:grid-cols-2">
            <figure className="aspect-[3/2] overflow-hidden bg-[#deddd8]">
              <img
                className="h-full w-full object-cover"
                src="/images/biciworks-argonaut-27.jpg"
                loading="lazy" decoding="async"
                alt="Rasmus assembling the custom Argonaut in the BiciWorks workshop"
              />
            </figure>
            <figure className="aspect-[3/2] overflow-hidden bg-[#deddd8]">
              <img
                className="h-full w-full object-cover"
                src="/images/biciworks-argonaut-29.jpg"
                loading="lazy" decoding="async"
                alt="BiciWorks workshop window reflection during the custom build"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="site-pad border-t border-[rgba(20,20,20,.15)] bg-white py-14 md:py-20">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-[#9a6a23]">Custom build enquiries</p>
            <h2 className="mt-5 text-3xl tracking-[-0.045em] md:text-5xl">Dream build in mind?</h2>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-[#5a5a5a] md:text-base">
              Swing by {contact.street} for a coffee and a chat with Rasmus, or send a WhatsApp to get things started.
            </p>
          </div>
          <a className="button-dark shrink-0" href={contact.whatsappUrl} target="_blank" rel="noreferrer">
            Message on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}

export function SocialRidesPage() {
  return (
    <div className="mt-[72px] bg-[#f7f6f2]">
      <header className="site-pad border-b border-[rgba(20,20,20,.15)]">
        <div className="mx-auto max-w-[1600px] pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="eyebrow text-[#9a6a23]">+ Community</p>
          <h1 className="mt-6 text-balance text-[clamp(2.75rem,8vw,8.75rem)] leading-[.98] tracking-[-0.06em] md:mt-10">
            Social Rides
          </h1>
          <div className="mt-8 grid gap-5 border-t border-[rgba(20,20,20,.15)] pt-6 md:mt-12 md:grid-cols-[.9fr_1.1fr] md:gap-10 lg:gap-16">
            <h2 className="max-w-xl text-balance text-2xl leading-tight tracking-[-0.035em] md:text-4xl">
              Good routes, good company, beer or coffee after.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-[#5a5a5a] md:ml-auto md:text-lg md:leading-8">
              Once a month or so, we roll out from the workshop for a social ride around Girona, mostly gravel and MTB, with road rides mixed in too. Often we end up at Dos Kiwis Brewing in Rupià or grab coffee back in town. All paces are welcome, and we ride together.
            </p>
          </div>
        </div>
      </header>

      <section className="site-pad py-20 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-7 flex items-end justify-between border-b border-[rgba(20,20,20,.15)] pb-4">
            <p className="eyebrow">Out together / Girona</p>
            <p className="hidden font-mono text-xs uppercase tracking-[.14em] text-[#5a5a5a] sm:block">Gravel · MTB · Road</p>
          </div>
          <div className="grid gap-8 md:grid-cols-[.82fr_1.18fr] md:gap-5">
            <figure className="aspect-[2/3] overflow-hidden bg-[#deddd8]">
              <img
                className="h-full w-full object-cover"
                src="/images/social-gravel-ride.jpg"
                loading="lazy" decoding="async"
                alt="Group gravel ride in motion outside Girona"
              />
            </figure>
            <figure className="aspect-[4/3] self-start overflow-hidden bg-[#deddd8] md:mt-12 lg:mt-28">
              <img
                className="h-full w-full object-cover"
                src="/images/social-road-shadow.jpg"
                loading="lazy" decoding="async"
                alt="High-contrast road cycling shadows in black and white"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="site-pad border-t border-[rgba(20,20,20,.15)] bg-white py-14 md:py-20">
        <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow text-[#9a6a23]">How to join</p>
            <h2 className="mt-5 text-3xl tracking-[-0.045em] md:text-5xl">Next Ride</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-[#5a5a5a] md:text-base">
              Dates, routes, and bike setups go out on Instagram ({contact.instagramHandle}) a few days before we roll.
            </p>
          </div>
          <div className="lg:justify-self-end"><RideInstagramLink /></div>
        </div>
      </section>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="mt-[72px] bg-[#f7f6f2]">
      <header className="site-pad border-b border-[rgba(20,20,20,.15)] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <h1 className="text-balance text-[clamp(3rem,6.8vw,7.75rem)] leading-[.95] tracking-[-0.06em]">About Me</h1>
          <p className="mt-7 max-w-2xl font-display text-2xl font-medium text-balance tracking-[-0.035em] md:text-4xl">Every Sunday ride starts with a good cup of coffee.</p>
        </div>
      </header>

      <section aria-labelledby="about-roots-title" className="site-pad border-b border-[rgba(20,20,20,.15)] py-14 md:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 md:grid-cols-[1.2fr_.8fr] lg:gap-20">
          <div>
            <h2 id="about-roots-title" className="eyebrow text-sm">01 / The Roots</h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#5a5a5a] md:text-lg md:leading-8">
              My name is Rasmus. I&apos;ve been working with bikes professionally since 2013, but my relationship with cycling goes back much further. Growing up racing juniors in Denmark, I spent the warmer months on the road and the winters on the mountain bike. These days, when I’m not working at the shop, you&apos;ll find me riding pretty much anything with two wheels.
            </p>
          </div>
          <figure className="w-full max-w-[300px] md:justify-self-center">
            <img className="h-auto w-full bg-[#deddd8]" src="/images/about-roots.webp" width={463} height={700} loading="lazy" decoding="async" alt="A young Rasmus racing on the road in Denmark" />
          </figure>
        </div>
      </section>

      <section aria-labelledby="about-shop-title" className="site-pad border-b border-[rgba(20,20,20,.15)] py-14 md:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 md:grid-cols-[1.15fr_.85fr] lg:gap-16">
          <div className="md:col-start-2 md:row-start-1">
            <h2 id="about-shop-title" className="eyebrow text-sm">02 / Girona &amp; the Shop</h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#5a5a5a] md:text-lg md:leading-8">
              In 2019, I moved to Girona, a place that quickly became home. Eventually, I decided to turn a long-time dream into reality and open my own bike shop. A place where I could do what I love, work on all kinds of bikes and bring a little more of the cycling community together.
            </p>
          </div>
          <figure className="md:col-start-1 md:row-start-1">
            <img className="h-auto w-full bg-[#deddd8]" src="/images/about-storefront.webp" width={1600} height={1067} loading="lazy" decoding="async" alt="Rasmus sitting in the BiciWorks shop window beneath the storefront lettering" />
          </figure>
        </div>
      </section>

      <section aria-labelledby="about-craft-title" className="site-pad border-b border-[rgba(20,20,20,.15)] py-14 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto max-w-2xl">
            <h2 id="about-craft-title" className="eyebrow text-sm">03 / The Craft &amp; Coffee</h2>
            <p className="mt-6 text-base leading-7 text-[#5a5a5a] md:text-lg md:leading-8">
              For me, one of the best things about being a bike mechanic is the variety. I enjoy getting stuck into a challenging build just as much as finding a creative solution to a tricky mechanical problem. No two projects are quite the same, and that&apos;s exactly how I like it. But just as important as the bikes are the people behind them. I love getting to know my customers, catching up with familiar faces and meeting new ones.
            </p>
          </div>
          <figure className="my-8 md:my-12">
            <img className="h-auto w-full bg-[#deddd8]" src="/images/about-rasmus-coffee.jpg" width={2000} height={1334} loading="lazy" decoding="async" alt="Rasmus pouring filter coffee in the morning sun inside BiciWorks" />
          </figure>
          <p className="mx-auto max-w-2xl text-base leading-7 text-[#5a5a5a] md:text-lg md:leading-8">
            I wanted the shop to be more than just a workshop. Somewhere you can bring your bike, ask questions, share a coffee or simply drop by for a chat. And speaking of coffee, every custom build starts with one. Always served black, of course. I&apos;m from Jutland, after all.
          </p>
        </div>
      </section>

      <section aria-labelledby="about-closing-title" className="site-pad bg-white py-14 md:py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="about-closing-title" className="max-w-3xl text-balance text-3xl tracking-[-0.045em] md:text-5xl">Every Sunday session ends with a good craft beer!</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#5a5a5a]">Whether you&apos;ve got a tricky bike problem, an idea for a custom build or just fancy a chat, you&apos;re always welcome to stop by.</p>
          </div>
          <div className="shrink-0"><ArrowLink to="/contact">Get in touch</ArrowLink></div>
        </div>
      </section>
    </div>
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
      <div className="site-pad mx-auto max-w-[1600px]"><img className="h-[55vh] min-h-[440px] w-full rounded-[4px] object-cover" src={image} alt="" /></div>
      <section className="site-pad mx-auto grid max-w-[1600px] gap-10 py-20 md:grid-cols-3 md:py-28">
        {items.map(([title, copy], index) => <article className="border-t border-black/20 pt-5" key={title}><p className="font-mono text-[10px] text-[#9a6a23]">0{index + 1}</p><h2 className="mt-8 text-2xl tracking-[-0.03em]">{title}</h2><p className="mt-4 max-w-sm text-sm leading-6 text-[#5a5a5a]">{copy}</p></article>)}
      </section>
      <section className="site-pad bg-white py-16 md:py-20"><div className="mx-auto flex max-w-[1600px] flex-col gap-6 md:flex-row md:items-center md:justify-between"><h2 className="text-3xl tracking-[-0.04em] md:text-5xl">Start a conversation.</h2><Link className="button-dark" to="/contact">Contact the workshop <span>→</span></Link></div></section>
    </div>
  );
}
