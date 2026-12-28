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

/** New pages open at the top; Back and Forward return to where the guest was. */
function useScrollPosition() {
  const location = useLocation();
  const type = useNavigationType();
  const positions = useRef(new Map<string, number>());

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const save = () => positions.current.set(location.key, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [location.key]);

  useLayoutEffect(() => {
    const target = type === "POP" ? positions.current.get(location.key) ?? 0 : 0;
    window.scrollTo({ top: target, behavior: "instant" });
    if (!target) return;
    // Rooms and photos may still be loading, so keep trying until the page is tall enough.
    let tries = 0;
    const timer = window.setInterval(() => {
      window.scrollTo({ top: target, behavior: "instant" });
      if (Math.abs(window.scrollY - target) < 2 || ++tries > 20) window.clearInterval(timer);
    }, 50);
    return () => window.clearInterval(timer);
    // Only a new page should move the scroll, not a change to its query string.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);
}

function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const [firstPath] = useState(pathname);
  useScrollPosition();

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
