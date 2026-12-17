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

function WorkshopLocation({ variant = "home" }: { variant?: "home" | "about" | "contact" }) {
  const about = variant === "about";
  const Heading = variant === "contact" ? "h1" : "h2";
  const NameHeading = variant === "contact" ? "h2" : "h3";
  const mapHeight = about ? "min-h-[360px] lg:min-h-[560px]" : "min-h-[340px] lg:min-h-[540px]";
  return (
    <section id={about ? undefined : "contact"} className="site-pad scroll-mt-24 bg-[#f7f6f2] py-20 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className={`mb-9 flex items-end justify-between ${about ? "border-b border-[rgba(20,20,20,.15)] pb-4" : ""}`}>
          <div><p className="eyebrow">{about ? "Workshop details" : "Contact"} / Location</p><Heading className="mt-4 text-4xl tracking-[-0.045em] md:text-6xl">Visit the workshop</Heading></div>
          <span className="hidden font-mono text-[10px] uppercase tracking-[.14em] text-[#777] md:block">{contact.city} old town</span>
        </div>
        <div className={`border bg-white lg:grid lg:grid-cols-2 ${about ? "border-[rgba(20,20,20,.15)]" : "overflow-hidden rounded-[4px] border-black/10"}`}>
          <div className={`bg-[#deddd8] ${mapHeight}`}>
            <iframe title={`Map to ${contact.name}`} className={`h-full w-full grayscale-[85%] ${mapHeight}`} src={contact.mapEmbedUrl} loading="lazy" />
          </div>
          <div className={`flex flex-col justify-between p-7 md:p-12 lg:p-14 ${about ? "border-t border-[rgba(20,20,20,.15)] lg:border-l lg:border-t-0" : ""}`}>
            <div>
              <p className="eyebrow text-[#e09f3e]">Open weekdays</p>
              <NameHeading className="mt-7 text-3xl tracking-[-0.035em] md:text-4xl">{contact.name}</NameHeading>
              <div className="mt-8 grid gap-7 text-sm leading-6 text-[#5a5a5a] sm:grid-cols-2">
                <div><p className="contact-label">Find us</p><p>{contact.street}<br />{contact.postalCode} {contact.city}{!about && `, ${contact.region}`}</p></div>
                <div><p className="contact-label">Opening hours</p><p>{contact.openingHours.map((hours) => <span className="block" key={hours}>{about ? hours.replace(/–/g, "-") : hours}</span>)}</p></div>
                <div><p className="contact-label">{about ? "Phone" : "Call"} / WhatsApp</p><a className="hover:text-black" href={contact.phoneHref}>{contact.phoneDisplay}</a></div>
                <div><p className="contact-label">Email</p><a className="break-all hover:text-black" href={contact.emailHref}>{contact.email}</a></div>
              </div>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <a className="contact-button" href={contact.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="contact-button" href={contact.phoneHref}>Call</a>
              <a className="contact-button" href={contact.emailHref}>Email</a>
              <a className="contact-button" href={contact.mapsUrl} target="_blank" rel="noreferrer">Google Maps</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  return <div className="mt-[72px]"><WorkshopLocation variant="contact" /></div>;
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
        <img className="block aspect-[3/2] w-full bg-[#deddd8] object-cover md:absolute md:inset-0 md:h-full md:object-[center_55%]" src="/images/biciworks-argonaut-27.jpg" width={3000} height={2000} loading="lazy" decoding="async" alt="Rasmus working on a custom Argonaut bike in the BiciWorks workshop" />
        <div className="site-pad relative mx-auto flex max-w-[1600px] items-center py-12 md:min-h-[clamp(28rem,48vw,48rem)] md:py-16">
          <div className="max-w-sm md:w-[26vw]">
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
          <h1 className="mt-10 text-[clamp(3.7rem,8vw,8.75rem)] leading-[.88] tracking-[-0.065em]">
            Workshop Services
          </h1>
          <div className="mt-12 grid gap-7 border-t border-[rgba(20,20,20,.15)] pt-6 md:grid-cols-2 md:gap-12">
            <h2 className="max-w-lg text-2xl leading-tight tracking-[-0.035em] md:text-4xl">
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
              className="border-b border-[rgba(20,20,20,.15)] py-10 last:border-b-0 md:border-b-0 md:px-8 md:py-14 md:first:pl-0 md:last:pr-0"
              key={tag}
            >
              <p className="eyebrow min-h-10">{tag}</p>
              <p className="mt-8 max-w-md text-sm leading-7 text-[#5a5a5a]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-pad py-20 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-7 flex items-end justify-between border-b border-[rgba(20,20,20,.15)] pb-4">
            <p className="eyebrow">Workshop / In practice</p>
            <p className="hidden font-mono text-[9px] uppercase tracking-[.14em] text-[#777] sm:block">Girona · 2025</p>
          </div>
          <div className="grid gap-px overflow-hidden bg-[rgba(20,20,20,.15)] md:grid-cols-[1.65fr_1fr]">
            <figure className="min-h-[520px] bg-[#deddd8] md:min-h-[820px]">
              <img
                className="h-full w-full object-cover"
                src="/images/workshop-wheel-truing.jpg"
                alt="Mechanic truing an ENVE wheel at the workshop bench"
              />
            </figure>
            <div className="grid min-h-[700px] gap-px bg-[rgba(20,20,20,.15)] md:min-h-[820px] md:grid-rows-2">
              <figure className="overflow-hidden bg-[#deddd8]">
                <img
                  className="h-full w-full object-cover"
                  src="/images/workshop-motion.jpg"
                  alt="Bicycle moving in a workstand in black and white"
                />
              </figure>
              <figure className="overflow-hidden bg-[#deddd8]">
                <img
                  className="h-full w-full object-cover object-center"
                  src="/images/workshop-bikepacking.jpg"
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
          <h1 className="mt-10 text-[clamp(3.7rem,8vw,8.75rem)] leading-[.88] tracking-[-0.065em]">
            Custom Bikes
          </h1>
          <div className="mt-12 grid gap-7 border-t border-[rgba(20,20,20,.15)] pt-6 md:grid-cols-[.8fr_1.2fr] md:gap-16">
            <h2 className="max-w-lg text-2xl leading-tight tracking-[-0.035em] md:text-4xl">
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
                className="flex min-h-24 items-center justify-center border-b border-r border-[rgba(20,20,20,.15)] px-4 text-center"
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
            <p className="hidden font-mono text-[9px] uppercase tracking-[.14em] text-[#777] sm:block">Argonaut · Custom gravel</p>
          </div>
          <figure className="aspect-[3/2] overflow-hidden bg-[#deddd8]">
            <img
              className="h-full w-full object-cover"
              src="/images/custom-argonaut-girona.jpg"
              alt="Custom Argonaut gravel bike against a Girona graffiti wall"
            />
          </figure>
          <div className="mt-px grid gap-px bg-[rgba(20,20,20,.15)] md:grid-cols-2">
            <figure className="aspect-[3/2] overflow-hidden bg-[#deddd8]">
              <img
                className="h-full w-full object-cover"
                src="/images/biciworks-argonaut-27.jpg"
                alt="Rasmus assembling the custom Argonaut in the BiciWorks workshop"
              />
            </figure>
            <figure className="aspect-[3/2] overflow-hidden bg-[#deddd8]">
              <img
                className="h-full w-full object-cover"
                src="/images/biciworks-argonaut-29.jpg"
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
          <h1 className="mt-10 text-[clamp(3.7rem,8vw,8.75rem)] leading-[.88] tracking-[-0.065em]">
            Social Rides
          </h1>
          <div className="mt-12 grid gap-7 border-t border-[rgba(20,20,20,.15)] pt-6 md:grid-cols-[.9fr_1.1fr] md:gap-16">
            <h2 className="max-w-xl text-2xl leading-tight tracking-[-0.035em] md:text-4xl">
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
            <p className="hidden font-mono text-[9px] uppercase tracking-[.14em] text-[#777] sm:block">Gravel · MTB · Road</p>
          </div>
          <div className="grid gap-8 md:grid-cols-[.82fr_1.18fr] md:gap-5">
            <figure className="aspect-[2/3] overflow-hidden bg-[#deddd8]">
              <img
                className="h-full w-full object-cover"
                src="/images/social-gravel-ride.jpg"
                alt="Group gravel ride in motion outside Girona"
              />
            </figure>
            <figure className="aspect-[4/3] overflow-hidden bg-[#deddd8] md:mt-28">
              <img
                className="h-full w-full object-cover"
                src="/images/social-road-shadow.jpg"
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
      <section className="site-pad border-b border-[rgba(20,20,20,.15)] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[.92fr_1.08fr] lg:gap-16">
          <div className="flex flex-col lg:py-4">
            <p className="eyebrow text-[#9a6a23]">+ About BiciWorks</p>
            <h1 className="mt-10 max-w-3xl text-[clamp(3.6rem,6.8vw,7.75rem)] leading-[.9] tracking-[-0.06em]">
              Run by a rider and mechanic.
            </h1>
            <div className="mt-auto pt-12 md:pt-20">
              <p className="max-w-2xl border-t border-[rgba(20,20,20,.15)] pt-6 text-base leading-7 text-[#5a5a5a] md:text-lg md:leading-8">
                BiciWorks is run by Rasmus, a formally trained Danish bike mechanic who grew up racing junior road in Denmark before making Girona home in 2019. You will find him out on the road, exploring Girona&apos;s gravel tracks, or riding enduro trails on his Pivot. That background goes straight into the workshop, whether he is building a dream bike from scratch or getting your everyday ride running smoothly.
              </p>
            </div>
          </div>
          <figure className="aspect-[3/2] overflow-hidden bg-[#deddd8] lg:aspect-[4/5]">
            <img
              className="h-full w-full object-cover object-[56%_center]"
              src="/images/about-rasmus-coffee.jpg"
              alt="Rasmus pouring filter coffee in the morning sun inside BiciWorks"
            />
          </figure>
        </div>
      </section>

      <WorkshopLocation variant="about" />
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
