import { lazy, Suspense } from "react";
import { Link } from "react-router";
import { navItems } from "../features/shared/constants/navigation";

const LandingPage = lazy(() => import("landingPage/main"));

function LandingPageView() {
  return (
    <div className="flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl shadow-sm border-b shadow-olive-50 bg-surface/80">
        <nav className="flex justify-between items-center px-8 py-4 w-full max-w-7xl mx-auto">
          <div className="text-xl font-black text-primary">
            Logística Editorial
          </div>

          <div className="hidden md:flex gap-8 items-center">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-slate-500 hover:text-primary font-bold"
              >
                {item.name}
              </a>
            ))}

            <Link
              to="/auth"
              className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold"
            >
              Entrar
            </Link>
          </div>
        </nav>
      </header>

      <Suspense fallback={<div>Loading...</div>}>
        <LandingPage />
      </Suspense>
    </div>
  );
}

export default LandingPageView;
