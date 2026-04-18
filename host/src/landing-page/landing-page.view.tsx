import { lazy, Suspense } from "react";
import { Link } from "react-router";

const LandingPage = lazy(() => import("landingPage/main"));

function LandingPageView() {
  return (
    <div className="flex flex-col">
      <div className="bg-blue-600 text-white px-2 py-1 rounded flex justify-between items-center">
        <span>JS Soluções</span>
        <span>
          <Link to="/onboard">Entrar/Registrar</Link>
        </span>
      </div>
      <Suspense fallback={<div>Loading...</div>}>
        <LandingPage />
      </Suspense>
    </div>
  );
}

export default LandingPageView;
