import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackgroundQR from '@/components/BackgroundQR';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import Products from '@/pages/Products';
import Contact from '@/pages/Contact';
import { useHashRoute } from '@/lib/router';
import { ThemeProvider, useTheme } from '@/lib/theme';

function Shell() {
  const route = useHashRoute();
  const { theme } = useTheme();

  return (
    <div className={`${theme === 'night' ? 'theme-night' : 'theme-light'} min-h-screen bg-white`}>
      <BackgroundQR />
      <Navbar route={route} />
      <main>
        {route === 'about' ? (
          <About />
        ) : route === 'services' ? (
          <Services />
        ) : route === 'products' ? (
          <Products />
        ) : route === 'contact' ? (
          <Contact />
        ) : (
          <Home />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Shell />
    </ThemeProvider>
  );
}
