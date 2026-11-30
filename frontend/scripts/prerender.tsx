import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { LanguageProvider } from '../src/contexts/LanguageContext';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import Home from '../src/pages/Home';
import About from '../src/pages/About';
import Location from '../src/pages/Location';
import Contact from '../src/pages/Contact';
import Services from '../src/pages/Services';
import Testimonials from '../src/pages/Testimonials';
import NotFound from '../src/pages/NotFound';

const routes = { '/': Home, '/about': About, '/location': Location, '/contact': Contact,
  '/services': Services, '/testimonials': Testimonials, '/404': NotFound };

export function render(path: keyof typeof routes) {
  const Page = routes[path];
  return renderToString(<LanguageProvider><StaticRouter location={path}>
    <Navbar /><main><Page /></main><Footer />
  </StaticRouter></LanguageProvider>);
}
