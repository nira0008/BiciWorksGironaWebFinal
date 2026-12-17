import { createBrowserRouter } from "react-router";
import { AboutPage, ContactPage, CustomBikesPage, HomePage, SocialRidesPage, WorkshopServicesPage } from "../pages";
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
        Component: AboutPage,
      },
      {
        path: "contact",
        Component: ContactPage,
      },
    ],
  },
]);
