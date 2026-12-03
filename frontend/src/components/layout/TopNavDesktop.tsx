import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { MAIN_MENU } from '@/data/mainMenu';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function TopNavDesktop() {
  const location = useLocation();

  // Desktop dropdown state (key of the open tab)
  const [openKey, setOpenKey] = useState<string>('');

  const toggleTab = (key: string) => {
    setOpenKey((prev) => (prev === key ? '' : key));
  };

  // Close dropdowns when the route changes
  useEffect(() => {
    setOpenKey('');
  }, [location.key]);

  return (
    <>
      {/* Desktop nav bar */}
      <nav className="mod-inner nav-wrapper hidden md:block">
        <div className="nav-contents flex items-center gap-8">
          {MAIN_MENU.map((link) => {
            const isDropdown = !link.href || link.sublinks.flat().length > 0;
            if (isDropdown) {
              return (
                <button
                  key={link.key}
                  type="button"
                  className="dropdown-link flex items-center gap-1 px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-gray-muted hover:text-accent transition-colors"
                  onClick={() => toggleTab(link.key)}
                  aria-expanded={openKey === link.key}
                >
                  {link.title}
                  {link.sublinks.flat().length > 0 && (
                    <span className="text-xs shrink-0">
                      {openKey === link.key ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </span>
                  )}
                </button>
              );
            }
            return (
              <Link
                key={link.key}
                to={link.href!}
                className="regular-link px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-gray-muted hover:text-accent transition-colors no-underline"
              >
                {link.title}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Dropdown submenus (desktop, positioned under the clicked item) */}
      <div className="nav-dropdown-anchor hidden md:block">
        <div className="mod-inner nav-dropdown-wrapper">
          {MAIN_MENU.map((link) => (
            <div key={link.key} className="relative">
              {link.sublinks && link.sublinks.flat().length > 0 && openKey === link.key && (
                <div
                  className="nav-dropdown absolute left-0 top-full mt-2 w-full min-w-[260px] bg-white border border-gray-border rounded-xl shadow-xl p-3 z-50"
                >
                  {link.sublinks.map((col, jx) => (
                    <div key={jx} className="nav-dropdown-column space-y-1.5">
                      {col.map((sublink) => (
                        <Link
                          key={sublink.url}
                          to={sublink.url}
                          className="nav-dropdown-link block px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-gray-muted hover:text-accent transition-colors no-underline"
                        >
                          {sublink.title}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
