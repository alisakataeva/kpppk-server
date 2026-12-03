import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { Search, Mail, Phone, MapPin, Menu as MenuIcon } from 'lucide-react';
import { useMobileNav } from './MobileNavContext';

const COLLEGE_NAME = 'Коми-Пермяцкий профессионально-педагогический колледж';
const COLLEGE_SUB = 'Ордена знак Почёта';

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const { toggle } = useMobileNav();

  const isHome = location.pathname === '/';

  const goToSearch = () => {
    navigate(`/search?text=${encodeURIComponent(searchText)}`);
  };

  return (
    <div className={`header-wrapper ${!isHome ? 'densed' : ''}`}>
      <header className="relative z-40 bg-white border-b border-gray-border">
        <div className="mod-inner mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-4">
            {/* Left: logo + title */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <Link to="/" className="header-logo flex items-center gap-2">
                <img src="/logo.svg" alt="Логотип КПППК" className="h-10 w-auto" />
              </Link>
              <div>
                <Link to="/" className="block text-xl font-museo font-bold text-primary leading-tight no-underline hover:no-underline">
                  {COLLEGE_NAME}
                </Link>
                <div className="text-xs font-museo text-gray-600 mt-0.5">{COLLEGE_SUB}</div>
              </div>
            </div>

            {/* Middle: search */}
            <div className="flex-1 md:max-w-md hidden md:flex">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  className="pl-10 pr-4 py-2 rounded-lg border border-gray-border bg-white text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Поиск по сайту"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && goToSearch()}
                />
                <button
                  type="button"
                  onClick={goToSearch}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Right: contacts */}
            <div className="flex items-center gap-4 text-sm font-museo text-primary hidden md:flex">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="max-w-[300px] truncate">
                  619000 Пермский край, г. Кудымкар, ул. Плеханова, 24
                </span>
              </div>
              <div className="h-6 w-px bg-gray-border mx-2" />
              <div className="flex items-center gap-1">
                <Phone className="w-4 h-4" />
                <a href="tel:+7342041108" className="no-underline hover:underline">
                  +7 342 604 11 08
                </a>
              </div>
              <div className="h-6 w-px bg-gray-border mx-2" />
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                <a href="mailto:kudkpppk@kudkpppk.permkrai.ru" className="no-underline hover:underline">
                  kudkpppk@kudkpppk.permkrai.ru
                </a>
              </div>
            </div>

            {/* Mobile: menu toggle */}
            <button
              type="button"
              onClick={toggle}
              className="md:hidden p-2 text-primary hover:bg-gray-100 rounded-lg"
              aria-label="Меню"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
