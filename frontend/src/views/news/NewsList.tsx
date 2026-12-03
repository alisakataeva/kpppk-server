import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { useNewsPagination } from '@/hooks/useApi';
import { Loader } from '@/components/ui/Loader';
import { InternalServerError } from '@/components/common/InternalServerError';
import { convertDate } from '@/hooks/useApi';
import { mediaUrl } from '@/services/api';

export function NewsList() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const pageParam = searchParams.get('page');
  const page = pageParam ? Math.max(1, parseInt(pageParam, 10) || 1) : 1;

  const { data: pagination, isPending, isError } = useNewsPagination(page);

  const goToPage = (p: number) => {
    navigate(`?page=${p}`);
  };

  if (isError) return <InternalServerError />;
  if (isPending || !pagination) return <Loader size={40} text="Загрузка новостей…" />;

  const { current_page, num_pages, news_list } = pagination;

  return (
    <div className="news-list-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">Новости</span>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="mod-inner mx-auto px-4 max-w-7xl">
          <div className="news-blocks grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news_list.map((n) => (
              <div key={n.id} className="news-block bg-white border border-gray-border rounded-xl overflow-hidden hover:shadow-md transition-all">
                <div className="news-block-img h-48 bg-gray-100 overflow-hidden">
                  <img src={mediaUrl(n.image)} alt={n.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="news-block-content p-5">
                  <Link to={`/news/${n.id}`} className="no-underline">
                    <h3 className="news-block-title font-museo font-bold text-primary text-base mb-2 line-clamp-2">{n.title}</h3>
                  </Link>
                  <div className="news-block-date flex items-center gap-1.5 text-xs text-gray-500 font-museo mb-3">
                    <Calendar className="w-3 h-3" /> {convertDate(n.created_at)}
                  </div>
                  <div className="news-block-text text-sm text-gray-700 font-museo line-clamp-3 mb-3">
                    {(n.text ?? '').replace(/\n/g, ' ').slice(0, 220)}…
                  </div>
                  <Link to={`/news/${n.id}`} className="text-sm font-museo text-accent font-medium no-underline hover:underline">
                    Читать далее →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {num_pages > 1 && (
            <div className="pagination mt-12 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => current_page > 1 && goToPage(current_page - 1)}
                disabled={current_page <= 1}
                className="pagination-btn is-prev-btn px-3 py-2 rounded-lg border border-gray-border text-sm font-museo text-primary hover:bg-gray-muted disabled:opacity-50 disabled:pointer-events-none"
                aria-label="Назад"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1 text-sm font-museo text-gray-600">
                Страница <span className="font-bold text-primary">{current_page}</span> из {num_pages}
              </div>

              <button
                onClick={() => current_page < num_pages && goToPage(current_page + 1)}
                disabled={current_page >= num_pages}
                className="pagination-btn is-next-btn px-3 py-2 rounded-lg border border-gray-border text-sm font-museo text-primary hover:bg-gray-muted disabled:opacity-50 disabled:pointer-events-none"
                aria-label="Вперёд"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="ml-auto flex items-center gap-1 text-xs text-gray-500 font-museo">
                {current_page} / {num_pages}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
