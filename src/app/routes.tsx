import { createBrowserRouter } from "react-router";
import { HomePage, InnerPage } from "../pages";
import { SiteLayout } from "../site";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },
      {
        path: "workshop-services",
        element: <InnerPage eyebrow="01 / Workshop" title="Service, without shortcuts." intro="From a quiet drivetrain to a complete overhaul, every bike receives the same careful diagnosis and considered workmanship." image="/images/biciworks-service.png" items={[
          ["Workshop service", "Repairs, seasonal service and complete rebuilds for road, gravel and mountain bikes."],
          ["Wheel building", "Hand-built wheels, spoke replacement, tension balancing and tubeless setup."],
          ["Race & travel prep", "Pre-event checks, bike packing, reassembly and the final details before you ride."],
        ]} />,
      },
      {
        path: "custom-bikes",
        element: <InnerPage eyebrow="02 / Custom bikes" title="Built around the way you ride." intro="A custom bike is a conversation. We translate your terrain, fit and ambitions into a singular machine—assembled and tuned in Girona." image="/images/biciworks-window.png" items={[
          ["Frame & fit", "We begin with your position, riding style and the roads you want to explore."],
          ["Component curation", "Purposeful choices from trusted makers, balanced for performance and longevity."],
          ["Build & handover", "Meticulous assembly, a detailed setup and follow-up once the bike has settled in."],
        ]} />,
      },
      {
        path: "social-rides",
        element: <InnerPage eyebrow="03 / Social rides" title="Good roads, shared." intro="Monthly rides from the workshop into the hills around Girona. Social pace, considered routes, and coffee at the end." image="/images/biciworks-hero.png" items={[
          ["Monthly roll-out", "Dates and routes are shared with our email list a few days before each ride."],
          ["All disciplines", "Road and gravel routes rotate with the season, weather and mood."],
          ["Ride together", "No racing and no one left behind. Bring a well-maintained bike and good energy."],
        ]} />,
      },
      {
        path: "about",
        element: <InnerPage eyebrow="04 / About" title="Independent by design." intro="BiciWorks is an independent workshop in the heart of Girona, built on deep mechanical knowledge and a simple belief: good bikes should be ridden." image="/images/biciworks-hero.png" items={[
          ["Local workshop", "A practical, welcoming space for Girona riders and visitors passing through."],
          ["Trusted craft", "Thoughtful diagnostics, honest advice and work we are proud to put our name to."],
          ["Rider led", "We ride these roads too. That local knowledge informs every setup and recommendation."],
        ]} />,
      },
    ],
  },
]);
