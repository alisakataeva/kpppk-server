import { useParams, Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { useNewsDetail } from '@/hooks/useApi';
import { Loader } from '@/components/ui/Loader';
import { NotFound } from '@/components/common/NotFound';
import { mediaUrl } from '@/services/api';
import { convertDate } from '@/hooks/useApi';

export function NewsDetail() {
  const { id } = useParams();
  const newsId = id ? parseInt(id, 10) : NaN;

  const { data: news, isPending, isError } = useNewsDetail(Number.isNaN(newsId) ? undefined : newsId);

  if (isError || newsId !== newsId) return <NotFound />;
  if (isPending || !news) return <Loader size={40} text="Загрузка новости…" />;

  return (
    <div className="news-detail-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <Link to="/news">Новости</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">{news.title}</span>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="mod-inner mx-auto px-4 max-w-3xl">
          <div className="news-detail-header mb-8">
            <div className="news-detail-date flex items-center gap-1.5 text-sm text-gray-500 font-museo mb-4">
              <Calendar className="w-4 h-4" /> {convertDate(news.created_at)}
            </div>
            <h1 className="news-detail-title text-3xl md:text-4xl font-museo font-bold text-primary mb-6 line-clamp-2">
              {news.title}
            </h1>
            {news.image && (
              <div className="news-detail-img mb-6 rounded-xl overflow-hidden border border-gray-border">
                <img src={mediaUrl(news.image)} alt={news.title} className="w-full h-auto object-cover block" />
              </div>
            )}
          </div>
          <div className="news-detail-text prose prose-sm text-gray-700 font-museo leading-relaxed">
            <div
              dangerouslySetInnerHTML={{ __html: (news.html ?? news.text ?? '').replace(/\n/g, '<br />') }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
