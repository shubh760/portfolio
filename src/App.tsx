import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ManifestoBand from './components/ManifestoBand';
import SelectedOperations from './components/SelectedOperations';
import Capabilities from './components/Capabilities';
import CareerLedger from './components/CareerLedger';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CaseDossierDialog from './components/CaseDossierDialog';
import CmdKDialog from './components/CmdKDialog';

export default function App() {
  const [activeCase, setActiveCase] = useState(0);
  const [dossier, setDossier] = useState<number | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const closeDossier = useCallback(() => setDossier(null), []);

  const jumpTo = useCallback((id: string) => {
    setPaletteOpen(false);
    setDossier(null);
    // Let the dialogs close and hand focus back before moving the page.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()),
    );
  }, []);

  const openFromPalette = useCallback((index: number) => {
    setPaletteOpen(false);
    setDossier(index);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar onOpenPalette={openPalette} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ManifestoBand />
        <SelectedOperations active={activeCase} onActiveChange={setActiveCase} onOpen={setDossier} />
        <Capabilities />
        <CareerLedger onOpen={setDossier} />
        <ContactSection />
      </main>
      <Footer onOpenPalette={openPalette} />

      {/* Palette first: its effect must close it before the dossier opens,
          so focus returns to the right place afterwards. */}
      <CmdKDialog
        open={paletteOpen}
        onClose={closePalette}
        onJump={jumpTo}
        onOpenCase={openFromPalette}
      />
      <CaseDossierDialog index={dossier} onChange={setDossier} onClose={closeDossier} />
    </>
  );
}
