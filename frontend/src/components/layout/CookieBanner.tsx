import { useEffect, useState } from 'react';

const TEXT =
  'Мы используем файлы cookie для улучшения работы сайта. Используя сайт, вы соглашаетесь на обработку персональных данных при помощи cookie-файлов.';

export function CookieBanner() {
  const [consentGiven, setConsentGiven] = useState<boolean | null>(null);

  useEffect(() => {
    setConsentGiven(localStorage.getItem('cookie_consent') === 'given');
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie_consent', 'given');
    setConsentGiven(true);
  };

  if (consentGiven) return null;

  return (
    <div className="cookie-banner fixed bottom-0 left-0 right-0 z-50 bg-primary text-white p-4 md:p-6">
      <div className="mod-inner mx-auto px-4 max-w-7xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="cookie-text text-sm font-museo leading-relaxed">
          {TEXT}
        </div>
        <button
          type="button"
          onClick={acceptCookies}
          className="self-start md:self-center px-5 py-2 rounded-lg bg-white text-primary font-museo font-medium hover:bg-gray-100 transition-colors"
        >
          OK
        </button>
      </div>
    </div>
  );
}
