import App from "./App";
import { BrowserRouter, Route, Routes } from "react-router";
import Support from "./features/support/support.view";

export default function RemoteApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/support" element={<Support />} />
        <Route path="/about" element={<div>Sobre</div>} />
      </Routes>
    </BrowserRouter>
  );
}
