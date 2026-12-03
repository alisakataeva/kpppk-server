import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTotal = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = scrollTotal > 0 ? document.documentElement.scrollTop / scrollTotal : 0;
      setVisible(ratio > 0.5);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="flex items-center justify-center w-12 h-12 bg-primary text-white rounded-full border border-white shadow-lg fixed bottom-[70px] right-[30px] z-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-opacity opacity-100 hover:opacity-90"
      aria-label="Наверх"
    >
      <ArrowUp className="w-6 h-6" />
      <span className="sr-only">Наверх</span>
    </button>
  );
}
