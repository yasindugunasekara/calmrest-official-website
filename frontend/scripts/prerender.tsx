import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import Home from '../src/pages/Home';
import About from '../src/pages/About';
import Location from '../src/pages/Location';
import Contact from '../src/pages/Contact';
import Testimonials from '../src/pages/Testimonials';
import NotFound from '../src/pages/NotFound';

export { setRoomSnapshot } from '../src/lib/roomSnapshot';

const routes = { '/': Home, '/about': About, '/location': Location, '/contact': Contact, '/testimonials': Testimonials, '/404': NotFound };

export function render(path: keyof typeof routes) {
  const Page = routes[path];
  return renderToString(<StaticRouter location={path}>
    <div className="flex min-h-dvh flex-col bg-white"><Navbar /><main id="content" className="flex-grow"><Page /></main><Footer /></div>
  </StaticRouter>);
}
