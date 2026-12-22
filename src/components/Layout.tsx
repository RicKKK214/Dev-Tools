import { useLayoutEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const { hash, pathname, key } = useLocation();
  const action = useNavigationType();

  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    } else if (action !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash, pathname, key, action]);

  return (
    <>
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
