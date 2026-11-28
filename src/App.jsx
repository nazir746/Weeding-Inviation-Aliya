import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import EnvelopeOverlay from './components/EnvelopeOverlay';
import InvitationContent from './components/InvitationContent';
import AudioToggle from './components/AudioToggle';
import Particles from './components/Particles';
import ScrollProgress from './components/ScrollProgress';
import Confetti from './components/Confetti';
import FlowerShower from './components/FlowerShower';
import { preloadBismillah } from './lib/preload';

function App() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Prefetch & decode hero calligraphy right after the envelope mounts
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => preloadBismillah(), { timeout: 250 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(preloadBismillah, 60);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showConfetti) return undefined;
    const timer = window.setTimeout(() => setShowConfetti(false), 1600);
    return () => window.clearTimeout(timer);
  }, [showConfetti]);

  const handleStartReveal = () => {
    preloadBismillah();
    setShowConfetti(true);
  };

  return (
    <div className="min-h-dvh bg-midnight text-cream overflow-x-hidden selection:bg-gold/30">

      {isRevealed && <ScrollProgress />}
      <Particles />
      <AudioToggle />
      {showConfetti && <Confetti />}

      {/* Mobile ambient glow - using radial-gradients instead of filter:blur for iOS performance */}
      <div className="fixed inset-0 md:hidden z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute w-[400px] h-[400px] -top-32 -left-32 opacity-60" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 60%)' }} />
        <div className="absolute w-[400px] h-[400px] -bottom-32 -right-32 opacity-50" style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 60%)' }} />
      </div>

      {/* Desktop Ambient Background */}
      <div className="fixed inset-0 hidden md:block z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-midnight via-transparent to-midnight" />
      </div>

      {/* Render invitation synchronously at full opacity underneath while EnvelopeOverlay fades out */}
      {isRevealed && (
        <div
          key="content"
          className="relative z-10 mx-auto w-full max-w-xl md:max-w-3xl px-3 sm:px-6 bg-midnight min-h-dvh shadow-2xl shadow-gold/5"
        >
          <FlowerShower />
          <InvitationContent />
        </div>
      )}

      <AnimatePresence>
        {!isRevealed && (
          <EnvelopeOverlay
            key="overlay"
            onPrepare={preloadBismillah}
            onStartReveal={handleStartReveal}
            onReveal={() => setIsRevealed(true)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
