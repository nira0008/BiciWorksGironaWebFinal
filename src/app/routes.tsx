import { createBrowserRouter } from "react-router";
import { AboutPage, ContactPage, HomePage, NotFoundPage } from "../pages";
import { SiteLayout } from "../site";
import { notFoundMetadata, pageMetadata } from "./page-metadata";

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
        path: "about",
        Component: AboutPage,
        handle: pageMetadata["/about"],
      },
      {
        path: "contact",
        Component: ContactPage,
        handle: pageMetadata["/contact"],
      },
      {
        path: "*",
        Component: NotFoundPage,
        handle: notFoundMetadata,
      },
    ],
  },
]);
