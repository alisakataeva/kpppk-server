import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { X } from 'lucide-react';
import type { SideMenuItem } from '@/types';

interface Props {
  navlinks: SideMenuItem[];
}

export function SideMenuMobile({ navlinks }: Props) {
  const location = useLocation();
  const [menuOpened, setMenuOpened] = useState(false);
  const sorted = navlinks.slice().sort((a, b) => a.order - b.order);

  return (
    <div className="sidemenu-mob-container md:hidden">
      <button
        type="button"
        onClick={() => setMenuOpened(true)}
        className="sidemenu-mob-open-btn w-full py-3 text-left pl-4 font-museo text-primary bg-gray-muted border border-gray-border rounded-lg hover:bg-gray-200 transition-colors"
      >
        Открыть список ссылок
      </button>
      <div
        className={`sidemenu-mob-wrapper fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-white shadow-2xl border-l border-gray-border transform transition-transform duration-300 ${
          menuOpened ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-border">
          <h2 className="font-museo font-bold text-lg text-primary">Разделы</h2>
          <button
            type="button"
            onClick={() => setMenuOpened(false)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {sorted.map((link) => (
            <Link
              key={link.url}
              to={link.url}
              onClick={() => setMenuOpened(false)}
              className={`block px-4 py-3 text-sm font-museo rounded-lg transition-colors no-underline ${
                location.pathname === link.url
                  ? 'bg-accent text-white'
                  : 'text-gray-700 hover:bg-gray-muted hover:text-accent'
              }`}
            >
              {link.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
