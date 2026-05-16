import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import Hero from './components/Hero';
import AICapabilities from './components/AICapabilities';
import HowItWorks from './components/HowItWorks';
import News from './components/News';
import LegalDomains from './components/LegalDomains';
import Tools from './components/Tools';
import CaseLaw from './components/CaseLaw';
import FAQ from './components/FAQ';
import UpcomingLaws from './components/UpcomingLaws';
import Pricing from './components/Pricing';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';

type Theme = 'light' | 'dark';

export default function App() {
  const [fsScale, setFsScale] = useLocalStorage<number>('lv-fs', 1);
  const [theme, setTheme] = useLocalStorage<Theme>('lv-theme', 'light');
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty('--fs-scale', String(fsScale));
  }, [fsScale]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [theme]);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <Header
        fsScale={fsScale}
        setFsScale={setFsScale}
        theme={theme}
        setTheme={setTheme}
        onSearchOpen={openSearch}
      />
      <main>
        <Hero />
        <AICapabilities />
        <HowItWorks />
        <News />
        <LegalDomains />
        <Tools />
        <CaseLaw />
        <FAQ />
        <UpcomingLaws />
        <Pricing />
        <Newsletter />
      </main>
      <Footer />
      <SearchModal isOpen={searchOpen} onClose={closeSearch} />
    </>
  );
}
