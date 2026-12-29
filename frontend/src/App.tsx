import "./lib/resetToken"; // Must stay first: it runs before analytics reads the address.
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BrowserRouter as Router, Navigate, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import ReactGA from "react-ga4";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { routes } from "./routes";
import { updateHead, origin } from "../seo/site.js";

ReactGA.initialize("G-W6VFYS47F8", { gtagOptions: { send_page_view: false } });

const bare = ["/login", "/register", "/forgot-password", "/reset-password", "/book"];

/** New pages open at the top, tabs scroll to their section, and Back and Forward return to where the guest was. */
function useScrollPosition() {
  const location = useLocation();
  const type = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const previous = useRef(location);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    // A new entry can start scrolling before this listener is replaced, so check whose scroll it is.
    const save = () => {
      if ((window.history.state?.key ?? "default") === location.key) positions.current.set(location.key, window.scrollY);
    };
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [location.key]);

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = location;
    const samePage = from !== location && from.pathname === location.pathname;
    // A change to the query string alone should not move the page.
    if (samePage && from.search !== location.search) return;

    const saved = type === "POP" ? positions.current.get(location.key) : undefined;
    const id = saved === undefined ? decodeURIComponent(location.hash.slice(1)) : "";
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = samePage && type !== "POP" && !calm ? "smooth" : "instant";
    const move = () => {
      if (id) document.getElementById(id)?.scrollIntoView({ behavior });
      else window.scrollTo({ top: saved ?? 0, behavior });
    };
    move();
    if (!id && !saved) return;
    // Rooms load after the page and change its height, so hold the place until the guest scrolls or presses something.
    const observer = new ResizeObserver(move);
    const page = document.getElementById("content");
    if (page) observer.observe(page);
    const release = () => observer.disconnect();
    const inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
    inputs.forEach((name) => window.addEventListener(name, release, { passive: true }));
    return () => {
      release();
      inputs.forEach((name) => window.removeEventListener(name, release));
    };
  }, [location, type]);
}

function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const [firstPath] = useState(pathname);
  useScrollPosition();

  // The first page has taken over from the HTML sent by the server.
  useEffect(() => document.documentElement.classList.remove("prerendered"), []);

  useEffect(() => {
    const loadedRoom = /^\/rooms\/[a-f0-9]{24}$/.test(path) &&
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href === origin + path;
    if (!loadedRoom) updateHead(path);
    ReactGA.send({ hitType: "pageview", page: path });
  }, [path]);

  const showLayout = !bare.includes(path);
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      {showLayout && <Navbar />}
      <main id="content" key={pathname} className={pathname === firstPath ? "flex-grow" : "page-in flex-grow"}>{children}</main>
      {showLayout && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/services" element={<Navigate to="/about" replace />} />
          {routes.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
        </Routes>
      </Layout>
    </Router>
  );
}
