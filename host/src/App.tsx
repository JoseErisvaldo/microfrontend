import "./App.css";
import { lazy, Suspense } from "react";

const LandingPage = lazy(() => import("landingPage/main"));

function App() {
  return (
    <>
      <div>JS Soluções</div>
      <Suspense fallback={<div>Loading...</div>}>
        <LandingPage />
      </Suspense>
    </>
  );
}

export default App;
