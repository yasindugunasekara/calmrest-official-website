import { lazy, Suspense, type ComponentType } from "react";
import { matchPath } from "react-router-dom";

type Load = () => Promise<{ default: ComponentType }>;

/** A code-split page that renders without a loading state once it has been preloaded. */
function page(load: Load) {
  let Ready: ComponentType | null = null;
  const preload = () => load().then((module) => { Ready = module.default; return module; });
  const Lazy = lazy(preload);
  function Page() {
    if (Ready) return <Ready />;
    return <Suspense fallback={<div role="status" className="min-h-[80vh]"><span className="sr-only">Loading</span></div>}><Lazy /></Suspense>;
  }
  return { Page, preload };
}

const recovery = page(() => import("./pages/auth/PasswordRecovery"));

export const routes = [
  { path: "/", ...page(() => import("./pages/Home")) },
  { path: "/rooms", ...page(() => import("./pages/Rooms")) },
  { path: "/rooms/:id", ...page(() => import("./pages/RoomDetails")) },
  { path: "/about", ...page(() => import("./pages/About")) },
  { path: "/location", ...page(() => import("./pages/Location")) },
  { path: "/testimonials", ...page(() => import("./pages/Testimonials")) },
  { path: "/write-review", ...page(() => import("./pages/WriteReview")) },
  { path: "/contact", ...page(() => import("./pages/Contact")) },
  { path: "/profile", ...page(() => import("./pages/Profile")) },
  { path: "/book", ...page(() => import("./pages/BookingPage")) },
  { path: "/login", ...page(() => import("./pages/auth/Login")) },
  { path: "/register", ...page(() => import("./pages/auth/Register")) },
  { path: "/forgot-password", ...recovery },
  { path: "/reset-password", ...recovery },
  { path: "*", ...page(() => import("./pages/NotFound")) },
];

export function preloadRoute(pathname: string) {
  return routes.find(({ path }) => matchPath(path, pathname))?.preload();
}
