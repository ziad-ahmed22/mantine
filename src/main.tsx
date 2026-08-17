import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { routes } from "./routes/routes.tsx";
import { MantineProvider } from "@mantine/core";
import { theme } from "./ui-config/theme.ts";
import { AppContext } from "./context/appContext.tsx";

import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/dropzone/styles.css";
import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="light">
      <AppContext>
        <RouterProvider router={routes} />
      </AppContext>
    </MantineProvider>
  </StrictMode>
);
