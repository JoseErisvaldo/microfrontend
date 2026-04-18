import { lazy, Suspense } from "react";
import { Link } from "react-router";

const LandingPage = lazy(() => import("landingPage/main"));

function LandingPageView() {
  return (
    <>
      <div>
        <span>JS Soluções</span>
        <span>
          <Link to="/onboard">Entrar/Registrar</Link>
        </span>
      </div>
      <Suspense fallback={<div>Loading...</div>}>
        <LandingPage />
      </Suspense>
    </>
  );
}

export default LandingPageView;
