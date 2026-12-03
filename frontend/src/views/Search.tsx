import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { useSearchPages } from '@/hooks/useApi';
import { Loader } from '@/components/ui/Loader';

export function Search() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState(searchParams.get('text') ?? '');

  const { data: results, isPending } = useSearchPages(query);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?text=${encodeURIComponent(query)}`);
  };

  return (
    <div className="search-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">Поиск</span>
        </div>
      </div>

      <div className="mod-inner mx-auto px-4 max-w-2xl">
        <form onSubmit={handleSubmit} className="search-wrapper flex flex-col md:flex-row gap-2 mb-8">
          <input
            type="text"
            className="search-input flex-1 px-4 py-2.5 rounded-lg border border-gray-border bg-white text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="Поиск по страницам сайта"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="search-btn btn btn-primary px-5 flex items-center gap-2"
          >
            <SearchIcon className="w-4 h-4" /> Найти
          </button>
        </form>

        <hr className="border-gray-border mb-6" />

        <h1 className="font-museo font-bold text-2xl text-primary mb-4">Результаты поиска:</h1>

        {isPending ? (
          <div className="flex items-center justify-center min-h-[200px]"><Loader size={36} /></div>
        ) : results && results.length > 0 ? (
          <div className="search-results space-y-3">
            {results.map((res, ix) => (
              <div key={res.url} className="search-result border-b border-gray-border pb-3 last:border-0">
                <div className="search-result-num inline-block w-5 h-5 rounded-full bg-primary text-white text-xs font-bold font-museo flex items-center justify-center mr-2">
                  {ix + 1}
                </div>
                <a href={res.url} className="search-result-link font-museo text-accent font-medium no-underline hover:underline text-base">
                  {res.title}
                </a>
              </div>
            ))}
          </div>
        ) : query.trim() ? (
          <div className="search-empty text-sm text-gray-500 font-museo text-center py-4">Ничего не найдено</div>
        ) : null}
      </div>
    </div>
  );
}
