import { Link, useLocation } from 'react-router-dom';
import type { SideMenuItem } from '@/types';

interface Props {
  navlinks: SideMenuItem[];
}

export function SideMenuDesktop({ navlinks }: Props) {
  const location = useLocation();
  return (
    <aside className="sidemenu hidden md:block">
      <nav className="space-y-1">
        {navlinks
          .slice()
          .sort((a, b) => a.order - b.order)
          .map((link) => (
            <Link
              key={link.url}
              to={link.url}
              className={`
                sidemenu-link block px-4 py-3 text-sm font-museo rounded-lg transition-colors
                ${location.pathname === link.url ? 'bg-accent text-white' : 'text-gray-700 hover:bg-gray-muted hover:text-accent'}
              `}
            >
              {link.title}
            </Link>
          ))}
      </nav>
    </aside>
  );
}
