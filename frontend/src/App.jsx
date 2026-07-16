import React, { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoStrip from './components/LogoStrip';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';
import AdminDashboard from './pages/AdminDashboard';

// Minimal hash-based routing — avoids pulling in react-router for a single
// extra route. "#/admin" renders the dashboard; anything else renders the
// marketing site.
function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return hash;
}

function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <Features />
        <Pricing />
        <Testimonials />
        <FAQ />
        <InquiryForm />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const hash = useHashRoute();
  const isAdmin = hash === '#/admin';

  return <ThemeProvider>{isAdmin ? <AdminDashboard /> : <LandingPage />}</ThemeProvider>;
}
