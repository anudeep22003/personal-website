import { createBrowserRouter } from "react-router";
import Homepage from "./pages/Homepage";
import RootLayout from "./Layout";
import ResumePage from "./pages/Resume";
import BlogListPage from "./pages/BlogList";
import BlogPostPage from "./pages/BlogPost";

export const routes = [
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Homepage />,
      },
      {
        path: "/resume",
        element: <ResumePage />,
      },
      {
        path: "/writings",
        element: <BlogListPage />,
      },
      {
        path: "/writings/:slug",
        element: <BlogPostPage />,
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
