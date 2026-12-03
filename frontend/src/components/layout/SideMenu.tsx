import type { SideMenuItem } from '@/types';
import { SideMenuDesktop } from './SideMenuDesktop';
import { SideMenuMobile } from './SideMenuMobile';

interface Props {
  navlinks: SideMenuItem[];
}

export function SideMenu({ navlinks }: Props) {
  return (
    <>
      <SideMenuDesktop navlinks={navlinks} />
      <SideMenuMobile navlinks={navlinks} />
    </>
  );
}
