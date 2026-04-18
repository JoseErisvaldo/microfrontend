import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import RemoteApp from "./RemoteApp";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <RemoteApp />
  </BrowserRouter>,
);
