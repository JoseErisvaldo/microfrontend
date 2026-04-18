import App from "./App";
import { Route, Routes } from "react-router";
import Support from "./features/support/support.view";

export default function RemoteApp() {
  return (
    <Routes>
      <Route index element={<App />} />
      <Route path="support" element={<Support />} />
      <Route path="about" element={<div>Sobre</div>} />
    </Routes>
  );
}
