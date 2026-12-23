import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource-variable/archivo/standard.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "@/styles/globals.css";
import App from "@/app/App";
import { router } from "@/app/router";
import { createSessionEndHandler } from "@/app/session";
import { setOnSessionEnd } from "@/lib/axios";
import { queryClient } from "@/lib/queryClient";

// Bản cũ lưu token và user ở đây: xóa khỏi trình duyệt của người dùng.
localStorage.removeItem("auth-storage");

setOnSessionEnd(createSessionEndHandler(queryClient, router));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
