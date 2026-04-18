import { lazy, Suspense } from "react";

const Onboard = lazy(() => import("onboard/main"));

function OnboardView() {
  return (
    <>
      <div> Bem vindo ao Onboard</div>
      <Suspense fallback={<div>Loading Onboard...</div>}>
        <Onboard />
      </Suspense>
    </>
  );
}

export default OnboardView;
