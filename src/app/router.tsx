import { createBrowserRouter } from "react-router-dom";
import { App } from "./app";

export const router = createBrowserRouter(
  [
    {
      element: <App />,

      children: [
        {
          path: "/",
          lazy: () => import("../features/personal"),
        },
        {
          path: "/address-work",
          lazy: () => import("../features/address-work"),
        },
        {
          path: "/loan-parameters",
          lazy: () => import("../features/loan"),
        },
        {
          path: "*",
          lazy: () => import("../features/not-found"),
        },
      ],
    },
  ],
  {
    basename: "/loan-application",
  }
);
