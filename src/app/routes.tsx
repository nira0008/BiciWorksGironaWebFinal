import { createBrowserRouter } from "react-router";
import { CustomBikesPage, HomePage, InnerPage, WorkshopServicesPage } from "../pages";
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
