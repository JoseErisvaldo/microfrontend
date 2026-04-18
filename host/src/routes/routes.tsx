import Auth from "../features/auth/auth.view";
import LandingPageView from "../features/landing-page/landing-page.view";
import NotFound from "../features/not-found";
import OnboardView from "../features/onboard/onboard.view";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";

export default function RoutesApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/landing-page" replace />} />
        <Route path="/landing-page/*" element={<LandingPageView />} />
        <Route path="/onboard/*" element={<OnboardView />} />
        <Route path="/auth/" element={<Auth />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
