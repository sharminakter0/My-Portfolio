import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import React from "react";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";

import Home from "./Page/Home/Home";
import ProjectDetails from "./Page/Home/ProjectDetails/ProjectDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/projects/:id",
    Component: ProjectDetails,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);