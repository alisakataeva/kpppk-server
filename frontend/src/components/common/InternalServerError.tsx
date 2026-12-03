import { Link } from 'react-router-dom';

export function InternalServerError() {
  return (
    <div className="internal-server-error flex flex-col items-center justify-center min-h-[400px] text-center px-6">
      <div className="internal-server-error-code text-6xl font-museo font-bold text-danger mb-2">500</div>
      <div className="internal-server-error-header text-sm font-museo font-semibold text-primary mb-1">
        Ошибка обращения к странице
      </div>
      <div className="internal-server-error-text text-sm text-gray-600 max-w-md mx-auto mb-6 leading-relaxed">
        Сервер временно не может отобразить запрашиваемую страницу, попробуйте обновить страницу через некоторое время.
      </div>
      <Link to="/" className="btn btn-light text-sm">
        На главную
      </Link>
    </div>
  );
}
