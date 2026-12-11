import { createBrowserRouter } from "react-router";
import { CustomBikesPage, HomePage, InnerPage, SocialRidesPage, WorkshopServicesPage } from "../pages";
import { SiteLayout } from "../site";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },
      {
        path: "workshop-services",
        Component: WorkshopServicesPage,
      },
      {
        path: "custom-bikes",
        Component: CustomBikesPage,
      },
      {
        path: "social-rides",
        Component: SocialRidesPage,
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
