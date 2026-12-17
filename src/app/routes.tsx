import { createBrowserRouter } from "react-router";
import { AboutPage, ContactPage, CustomBikesPage, HomePage, SocialRidesPage, WorkshopServicesPage } from "../pages";
import { SiteLayout } from "../site";
import { pageMetadata } from "./page-metadata";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      {
        index: true,
        Component: HomePage,
        handle: pageMetadata["/"],
      },
      {
        path: "workshop-services",
        Component: WorkshopServicesPage,
        handle: pageMetadata["/workshop-services"],
      },
      {
        path: "custom-bikes",
        Component: CustomBikesPage,
        handle: pageMetadata["/custom-bikes"],
      },
      {
        path: "social-rides",
        Component: SocialRidesPage,
        handle: pageMetadata["/social-rides"],
      },
      {
        path: "about",
        Component: AboutPage,
        handle: pageMetadata["/about"],
      },
      {
        path: "contact",
        Component: ContactPage,
        handle: pageMetadata["/contact"],
      },
    ],
  },
]);
