import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="not-found flex flex-col items-center justify-center min-h-[400px] text-center px-6">
      <div className="not-found-code text-6xl font-museo font-bold text-gray-800 mb-2">404</div>
      <div className="not-found-text text-sm font-museo text-gray-600 mb-6">Страница не найдена</div>
      <Link to="/" className="btn btn-light text-sm">
        На главную
      </Link>
    </div>
  );
}
