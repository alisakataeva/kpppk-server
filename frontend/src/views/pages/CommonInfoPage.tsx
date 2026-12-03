import { useParams, Link } from 'react-router-dom';
import { usePageGroup } from '@/hooks/useApi';
import { Loader } from '@/components/ui/Loader';
import { NotFound } from '@/components/common/NotFound';
import { SideMenu } from '@/components/layout/SideMenu';
import type { SideMenuItem } from '@/types';

export function CommonInfoPage() {
  const { page_group, page_code } = useParams();

  const { data: menu, isPending, isError } = usePageGroup(page_group);

  if (isError) return <NotFound />;
  if (isPending) return <Loader size={40} text="Загрузка страницы…" />;

  const currentPage = (menu ?? []).find(
    (p) => p.url === `/page/${page_group ?? ''}/${page_code ?? ''}`
  );
  const groupName =
    currentPage?.group_name ?? (page_group ?? '').replace(/-/g, ' ');

  if (!currentPage || !currentPage.content) return <NotFound />;

  return (
    <div className="common-info-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">{groupName} — {currentPage.title}</span>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="mod-inner mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-3 hidden lg:block">
              <SideMenu navlinks={menu as unknown as SideMenuItem[]} />
            </aside>
            <div className="lg:col-span-9">
              <h1 className="font-museo font-bold text-2xl md:text-3xl text-primary mb-6">
                {currentPage.title}
              </h1>
              <div
                className="page content prose prose-lg text-gray-700 font-museo leading-relaxed"
                dangerouslySetInnerHTML={{ __html: currentPage.content }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
