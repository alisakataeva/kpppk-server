import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useMobileNav } from './MobileNavContext';
import { MAIN_MENU } from '@/data/mainMenu';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

export function TopNavMobile() {
  const { isOpen, close } = useMobileNav();
  const location = useLocation();
  const [openedTab, setOpenedTab] = useState<string>('');

  const toggleDropdown = (key: string) => {
    setOpenedTab((prev) => (prev === key ? '' : key));
  };

  // Reset state on route change
  useEffect(() => {
    setOpenedTab('');
    close();
  }, [location.key, close]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      />
      {/* Drawer */}
      <div className="relative flex-1 w-full max-w-xs bg-white shadow-2xl border-l border-gray-border flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-border">
          <h2 className="font-museo font-bold text-lg text-primary">Меню</h2>
          <button type="button" onClick={close} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {MAIN_MENU.map((link) => {
            const isDropdown = !link.href || link.sublinks.flat().length > 0;
            if (isDropdown) {
              return (
                <div key={link.key} className="border border-gray-border rounded-lg overflow-hidden">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between px-4 py-3 text-sm font-museo text-primary bg-gray-muted hover:bg-gray-200 transition-colors"
                    onClick={() => toggleDropdown(link.key)}
                    aria-expanded={openedTab === link.key}
                  >
                    {link.title}
                    <span className="text-xs shrink-0">
                      {openedTab === link.key ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </span>
                  </button>
                  {openedTab === link.key && (
                    <div className="border-t border-gray-border bg-white">
                      {link.sublinks.map((col, jx) => (
                        <div key={jx} className="border-l border-gray-border pl-2 space-y-1">
                          {col.map((sublink) => (
                            <Link
                              key={sublink.url}
                              to={sublink.url}
                              onClick={close}
                              className="block px-4 py-2 text-sm font-museo text-primary hover:bg-accent hover:text-white transition-colors no-underline"
                            >
                              {sublink.title}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link
                key={link.key}
                to={link.href!}
                onClick={close}
                className="block px-4 py-3 text-sm font-museo text-primary rounded-lg hover:bg-accent hover:text-white transition-colors no-underline border-b border-gray-border/50 last:border-0"
              >
                {link.title}
              </Link>
            );
          })}
        </div>
        <div className="p-4 border-t border-gray-border">
          <div className="text-xs font-museo text-gray-500 uppercase tracking-wider mb-2">Контакты</div>
          <p className="text-sm font-museo text-primary">+7 342 604 11 08</p>
          <p className="text-sm font-museo text-primary">kudkpppk@kudkpppk.permkrai.ru</p>
        </div>
      </div>
    </div>
  );
}
