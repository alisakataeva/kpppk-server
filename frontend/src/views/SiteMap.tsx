import { Link } from 'react-router-dom';
import { MAIN_MENU } from '@/data/mainMenu';

const SITE_TITLE = 'Коми-Пермяцкий профессионально-педагогический колледж';

export function SiteMap() {
  return (
    <div className="sitemap-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">Карта сайта</span>
        </div>
      </div>

      <div className="mod-inner mx-auto px-4 max-w-7xl py-4">
        <div className="sitemap">
          {/* Left column: main sections */}
          <div className="sitemap-column">
            <div className="sitemap-block mb-8">
              <Link to="/" className="sitemap-header-link block px-4 py-3 rounded-lg bg-primary text-white font-museo font-bold text-base no-underline">
                {SITE_TITLE}
              </Link>
            </div>
            <div className="sitemap-block mb-8">
              <Link to="/news" className="sitemap-header-link block px-4 py-3 rounded-lg bg-accent text-white font-museo font-bold text-base no-underline">
                Новости
              </Link>
            </div>
          </div>

          {/* Middle columns: grouped sections from MAIN_MENU */}
          <div className="sitemap-column">
            {MAIN_MENU.filter((m) => m.key === 'common_info').map((section) => (
              <div key={section.key} className="sitemap-block mb-8">
                <div className="sitemap-header font-museo font-bold text-primary text-lg mb-3">
                  {section.title}
                </div>
                <div className="space-y-1">
                  {section.sublinks.flat().map((link) => (
                    <div key={link.url} className="sitemap-link-wrapper">
                      <Link
                        to={link.url}
                        className="sitemap-link block px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-accent hover:text-white transition-colors no-underline"
                      >
                        {link.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="sitemap-column">
            {['college', 'applicants', 'students'].map((key) => {
              const section = MAIN_MENU.find((m) => m.key === key);
              if (!section) return null;
              return (
                <div key={key} className="sitemap-block mb-8">
                  <div className="sitemap-header font-museo font-bold text-primary text-lg mb-3">
                    {section.title}
                  </div>
                  <div className="space-y-1">
                    {section.sublinks.flat().map((link) => (
                      <div key={link.url} className="sitemap-link-wrapper">
                        <Link
                          to={link.url}
                          className="sitemap-link block px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-accent hover:text-white transition-colors no-underline"
                        >
                          {link.title}
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            <div className="sitemap-block mb-8">
              <div className="sitemap-header font-museo font-bold text-primary text-lg mb-3">
                Прочие разделы
              </div>
              <div className="space-y-1">
                <Link to="/prof" className="sitemap-link block px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-accent hover:text-white transition-colors no-underline">
                  Профессионалитет
                </Link>
                <Link to="/champ" className="sitemap-link block px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-accent hover:text-white transition-colors no-underline">
                  Чемпионат
                </Link>
                <Link to="/schedule" className="sitemap-link block px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-accent hover:text-white transition-colors no-underline">
                  Расписание занятий
                </Link>
                <Link to="/search" className="sitemap-link block px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-accent hover:text-white transition-colors no-underline">
                  Поиск
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
