import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';

const EVENTS: Record<string, { title: string; date: string; time: string; html: string }> = {
  '1': {
    title: 'Открытый семинар по образованию: «Ребенок для утопии. Опыт воспитания в 1920-1930-х гг.»',
    date: '18 ноября 2025',
    time: '16:30',
    html: '<p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Esse placeat eius eligendi obcaecati explicabo incidunt minima culpa alias, harum fugit rerum impedit nostrum corporis facere quam? Rerum pariatur libero unde.</p>',
  },
  '2': {
    title: 'XI Международная научно-практическая конференция по спортивному менеджменту и праву',
    date: '19 ноября 2025',
    time: '16:00',
    html: '<p>Описание мероприятия скоро будет добавлено.</p>',
  },
  '3': {
    title: 'Семинар Центра трансфера и управления социально-экономической информацией',
    date: '20 ноября 2025',
    time: '16:00',
    html: '<p>Описание мероприятия скоро будет добавлено.</p>',
  },
};

export function EventDetail() {
  const { id } = useParams();
  const event = EVENTS[id ?? ''];

  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-6">
        <h2 className="text-2xl font-museo font-bold text-primary mb-2">Страница не найдена</h2>
        <Link to="/events" className="btn btn-light text-sm">К списку мероприятий</Link>
      </div>
    );
  }

  return (
    <div className="event-detail-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <Link to="/events">Мероприятия</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">{event.title}</span>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="mod-inner mx-auto px-4 max-w-3xl">
          <div className="event-detail page">
            <h1 className="event-detail-title text-3xl md:text-4xl font-museo font-bold text-primary mb-2">
              {event.title}
            </h1>
            <div className="flex gap-6 text-sm font-museo text-gray-600 mb-6">
              <div className="event-detail-date flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> {event.date}
              </div>
              <div className="event-detail-time flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> {event.time}
              </div>
            </div>
            <div className="event-detail-text prose prose-sm text-gray-700 font-museo leading-relaxed">
              {event.html.split('\n').map((p, i) => (p ? <p key={i} dangerouslySetInnerHTML={{ __html: p }} /> : null))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
