import { useParams, Link } from 'react-router-dom';
import { useProgramDetail } from '@/hooks/useApi';
import { Loader } from '@/components/ui/Loader';
import { NotFound } from '@/components/common/NotFound';
import { mediaUrl } from '@/services/api';

export function ProgramDetail() {
  const { id } = useParams();
  const programId = id ? parseInt(id, 10) : NaN;

  const { data: program, isPending, isError } = useProgramDetail(
    Number.isNaN(programId) ? undefined : programId
  );

  if (isError || programId !== programId) return <NotFound />;
  if (isPending || !program) return <Loader size={40} text="Загрузка программы…" />;

  return (
    <div className="program-detail-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <Link to="/programs">Программы</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">{program.code} — {program.name}</span>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="mod-inner mx-auto px-4 max-w-3xl">
          <div className="program-detail max-w-lg">
            <div className="program-detail-code text-xs font-museo font-bold text-accent uppercase tracking-wider mb-1">
              {program.code}
            </div>
            <h1 className="program-detail-name text-3xl md:text-4xl font-museo font-bold text-primary mb-4 line-clamp-2">
              {program.name}
            </h1>
            {program.image && (
              <div className="program-detail-img mb-6 rounded-xl overflow-hidden border border-gray-border">
                <img src={mediaUrl(program.image)} alt={program.name} className="w-full h-auto object-cover block" />
              </div>
            )}
            <div className="program-detail-description text-lg text-gray-700 font-museo leading-relaxed">
              {program.description}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
