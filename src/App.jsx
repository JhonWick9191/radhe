import { lazy, Suspense } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import RadheOverlay from './components/RadheOverlay';
import SeoHead from './components/SeoHead';
import { RadheProvider } from './context/RadheContext';
import { RouterProvider } from './context/RouterContext';
import { useRouter } from './hooks/useRouter';
import './App.css';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const SevaPage = lazy(() => import('./pages/SevaPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const JoinUsPage = lazy(() => import('./pages/JoinUsPage'));
const SupportSevaPage = lazy(() => import('./pages/SupportSevaPage'));

function AppRoutes() {
  const { currentPath } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/seva':
        return <SevaPage />;
      case '/events':
        return <EventsPage />;
      case '/blogs':
        return <BlogsPage />;
      case '/contact':
        return <ContactPage />;
      case '/join-us':
        return <JoinUsPage />;
      case '/support-seva':
      case '/donate':
        return <SupportSevaPage />;
      default:
        return <HomePage />;
    }
  };

  const canonicalPath = currentPath === '/donate' ? '/support-seva' : currentPath;

  return (
    <>
      <SeoHead path={canonicalPath} />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Suspense
          fallback={
            <div className="site-container route-loading hindi-text" role="status" lang="hi">
              राधे राधे
            </div>
          }
        >
          {renderPage()}
        </Suspense>
      </main>
      <Footer />
      <RadheOverlay />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <RadheProvider>
        <AppRoutes />
      </RadheProvider>
    </RouterProvider>
  );
}
