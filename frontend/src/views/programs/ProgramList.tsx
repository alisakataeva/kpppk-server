import { Link } from 'react-router-dom';
import { useProgramList } from '@/hooks/useApi';
import { Loader } from '@/components/ui/Loader';
import { InternalServerError } from '@/components/common/InternalServerError';
import { mediaUrl } from '@/services/api';

export function ProgramList() {
  const { data: programs, isPending, isError } = useProgramList();

  if (isError) return <InternalServerError />;
  if (isPending) return <Loader size={40} text="Загрузка программ…" />;

  return (
    <div className="program-list-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">Образование</span>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="mod-inner mx-auto px-4 max-w-7xl">
          <div className="education-block mb-10">
            <h1 className="text-2xl font-museo font-bold text-primary mb-2">
              Программы подготовки квалифицированных рабочих и служащих
            </h1>
            <p className="text-sm text-gray-600 font-museo">
              Список специальностей и профессий, реализуемых в колледже. Данные загружаются из базы бэкенда.
            </p>
          </div>

          <div className="program-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(programs ?? []).map((p) => (
              <Link
                key={p.id}
                to={`/programs/${p.id}`}
                className="program-block block bg-white border border-gray-border rounded-xl overflow-hidden hover:shadow-md transition-all no-underline"
              >
                <div className="program-block-img h-48 bg-gray-100 overflow-hidden">
                  <img src={mediaUrl(p.image)} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-4">
                  <div className="program-block-code text-xs font-museo font-bold text-accent mb-1 uppercase tracking-wide">
                    {p.code}
                  </div>
                  <div className="program-block-name font-museo font-bold text-primary text-base mb-1 line-clamp-2">
                    {p.name}
                  </div>
                  <div className="program-block-description text-sm text-gray-700 font-museo line-clamp-3">
                    {p.description}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
