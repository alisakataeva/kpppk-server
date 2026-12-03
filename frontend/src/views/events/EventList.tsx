import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';

const EVENTS = [
  {
    id: 1,
    title: 'Открытый семинар по образованию: «Ребенок для утопии. Опыт воспитания в 1920-1930-х гг.»',
    text: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Esse placeat eius eligendi obcaecati explicabo incidunt minima culpa alias, harum fugit rerum impedit nostrum corporis facere quam? Rerum pariatur libero unde.',
    date: '18 ноября 2025',
    time: '16:30',
  },
  {
    id: 2,
    title: 'XI Международная научно-практическая конференция по спортивному менеджменту и праву «Сохранение целостности международной ...»',
    text: 'Описание мероприятия скоро будет добавлено.',
    date: '19 ноября 2025',
    time: '16:00',
  },
  {
    id: 3,
    title: 'Семинар Центра трансфера и управления социально-экономической информацией',
    text: 'Описание мероприятия скоро будет добавлено.',
    date: '20 ноября 2025',
    time: '16:00',
  },
];

export function EventList() {
  return (
    <div className="event-list-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">Мероприятия</span>
        </div>
      </div>

      <div className="page-wrapper">
        <div className="mod-inner mx-auto px-4 max-w-4xl">
          <div className="event-list page">
            <div className="event-list-title font-museo font-bold text-xl text-primary mb-6">
              Ближайшие мероприятия:
            </div>
            <div className="event-block-wrapper space-y-3">
              {EVENTS.map((event) => (
                <div key={event.id} className="event-block border border-gray-border rounded-xl p-5 bg-white hover:shadow-md transition-colors">
                  <Link to={`/events/${event.id}`} className="no-underline">
                    <div className="event-datetime flex items-center gap-4 mb-3">
                      <div className="event-date flex items-center gap-1.5 text-sm font-museo text-primary">
                        <Calendar className="w-3.5 h-3.5 shrink-0" /> {event.date}
                      </div>
                      <div className="event-time flex items-center gap-1.5 text-sm font-museo text-gray-600">
                        <Clock className="w-3.5 h-3.5 shrink-0" /> {event.time}
                      </div>
                    </div>
                    <div className="event-title font-museo font-semibold text-primary text-base line-clamp-2">{event.title}</div>
                    <div className="event-content mt-2 text-sm text-gray-700 font-museo leading-relaxed">
                      {event.text}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
