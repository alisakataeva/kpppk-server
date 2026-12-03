import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ImageCarousel } from '@/components/common/ImageCarousel';
import { useNewsLanding, useProgramLanding } from '@/hooks/useApi';
import { Loader } from '@/components/ui/Loader';
import { mediaUrl, feedbackApi } from '@/services/api';

const SCAMMERS_IMAGES = Array.from({ length: 10 }, (_, i) => `/assets/img/scammersinfo/${i + 1}.jpg`);
const CYBER_IMAGES = Array.from({ length: 19 }, (_, i) => `/assets/img/cybersecurity/${i + 1}.jpg`);

const LANDING_EVENTS = [
  {
    title: 'Открытый семинар по образованию: «Ребенок для утопии. Опыт воспитания в 1920-1930-х гг.»',
    date: 'Сегодня',
    time: '16:00',
    to: '/events/1',
  },
  {
    title: 'XI Международная научно-практическая конференция по спортивному менеджменту и праву «Сохранение целостности международной ...»',
    date: 'Завтра',
    time: '16:00',
    to: '/events/2',
  },
  {
    title: 'Семинар Центра трансфера и управления социально-экономической информацией: «Презентация ALGOPACK: инновационного ...»',
    date: '19 ноября',
    time: '16:00',
    to: '/events/3',
  },
];

export function Landing() {
  const { data: news, isPending: newsPending } = useNewsLanding();
  const { data: programs, isPending: programsPending } = useProgramLanding();

  return (
    <div className="landing-page">
      {/* Hero / slider */}
      <section className="mod-outer slider-wrapper">
        <div className="mod-inner">
          <div className="relative rounded-2xl overflow-hidden bg-gray-100 border border-gray-border" style={{ minHeight: '320px' }}>
            <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-museo text-lg">
              Баннеры głównой страницы (настроить через эндпоинт /api/slider)
            </div>
          </div>
        </div>
      </section>

      {/* Information security carousel */}
      <section className="cyber-security-wrapper py-12 bg-[#4299fe]">
        <div className="mod-inner mx-auto px-4 max-w-7xl">
          <div className="landing-title is-white mb-8">Кибербезопасность</div>
          <ImageCarousel images={CYBER_IMAGES} height="260px" autoplayDelay={4000} />
        </div>
      </section>

      {/* Scammers info carousel */}
      <section className="scammers-info-wrapper py-12 bg-[#eee]">
        <div className="mod-inner mx-auto px-4 max-w-7xl">
          <div className="landing-title mb-8">Осторожно, мошенники</div>
          <ImageCarousel images={SCAMMERS_IMAGES} height="200px" autoplayDelay={4000} />
        </div>
      </section>

      {/* News */}
      <section className="news-wrapper py-12">
        <div className="mod-outer">
          <div className="mod-inner mx-auto px-4 max-w-7xl">
            <div className="flex items-center justify-between mb-6">
              <div className="landing-title">Новости</div>
              <Link to="/news" className="btn btn-light text-sm">Показать все новости</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {newsPending ? (
                <div className="col-span-4 h-40 flex items-center justify-center"><Loader size={32} /></div>
              ) : (
                (news ?? []).map((n) => (
                  <Link
                    key={n.id}
                    to={`/news/${n.id}`}
                    className="new-item block bg-white border border-gray-border rounded-xl overflow-hidden hover:shadow-md transition-all no-underline group"
                  >
                    <div className="new-pic-wrapper h-40 bg-gray-100 overflow-hidden">
                      <img src={mediaUrl(n.image)} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-museo font-bold text-primary text-base mb-1 line-clamp-2">{n.title}</h3>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="programs-wrapper py-12 bg-[#f8f8f8]">
        <div className="mod-outer">
          <div className="mod-inner mx-auto px-4 max-w-7xl">
            <div className="landing-title mb-8">Мы обучаем по специальностям:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {programsPending ? (
                <div className="col-span-3 h-40 flex items-center justify-center"><Loader size={32} /></div>
              ) : [
                ...((programs ?? []).slice(0, 5).map((p) => (
                  <div key={p.id} className="program-item bg-white border border-gray-border rounded-xl p-5 flex flex-col h-full">
                    <div className="program-icon-wrapper w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center mb-3 text-white font-bold text-xs font-museo">
                      {p.code.slice(0, 2)}
                    </div>
                    <div className="program-name font-museo font-semibold text-primary text-base leading-tight mb-2">{p.name}</div>
                    <div className="mt-auto text-sm text-gray-600 font-museo">{p.description}</div>
                  </div>
                ))),
                <Link
                  to="/page/applicants/professions"
                  className="program-item flex items-center justify-center gap-2 bg-white border border-gray-border rounded-xl p-5 hover:bg-gray-muted transition-colors"
                >
                  <span>Все программы</span>
                </Link>,
              ]}
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="events-wrapper py-12">
        <div className="mod-outer">
          <div className="mod-inner mx-auto px-4 max-w-7xl">
            <div className="landing-title is-white mb-8">Мероприятия</div>
            <div className="space-y-3">
              {LANDING_EVENTS.map((ev) => (
                <Link
                  key={ev.to}
                  to={ev.to}
                  className="event-item flex items-start gap-4 p-4 bg-white border border-gray-border rounded-xl hover:bg-gray-50 transition-colors no-underline"
                >
                  <div className="event-datetime flex flex-col gap-1 flex-shrink-0 w-20">
                    <div className="event-date flex items-center gap-1.5 text-sm font-museo text-primary">
                      <Calendar className="w-3.5 h-3.5 shrink-0" /> {ev.date}
                    </div>
                    <div className="event-time flex items-center gap-1.5 text-sm font-museo text-gray-600">
                      <Clock className="w-3.5 h-3.5 shrink-0" /> {ev.time}
                    </div>
                  </div>
                  <div className="event-title text-sm font-museo text-gray-800 leading-relaxed">{ev.title}</div>
                </Link>
              ))}
              <Link to="/events" className="btn btn-light text-sm mt-4">Показать все мероприятия</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback */}
      <section className="feedback-wrapper py-12">
        <div className="mod-outer">
          <div className="mod-inner mx-auto px-4 max-w-7xl">
            <div className="landing-title mb-8">Обратная связь</div>
            <FeedbackForm />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeedbackForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [errMsg, setErrMsg] = useState('');

  const isValid = () => {
    if (!name.trim()) { setErrMsg('Поле Имя не заполнено'); return false; }
    if (!email.trim()) { setErrMsg('Поле E-mail не заполнено'); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErrMsg('Некорректный E-mail'); return false; }
    if (!message.trim()) { setErrMsg('Поле Сообщение не заполнено'); return false; }
    setErrMsg('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid()) return;
    setStatus('sending');
    try {
      await feedbackApi.send(email, name, message);
      setStatus('ok');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrMsg('Не удалось отправить сообщение. Попробуйте позже.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6">
      <div className="md:col-span-7">
        <input
          type="text"
          placeholder="Ваше имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg border border-gray-border bg-white text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent mb-3"
        />
        <input
          type="email"
          placeholder="Ваш e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg border border-gray-border bg-white text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent mb-3"
        />
        <textarea
          placeholder="Сообщение"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="w-full px-4 py-2.5 rounded-lg border border-gray-border bg-white text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
        />
        {errMsg && (
          <div className="mt-3 text-sm text-danger">{errMsg}</div>
        )}
      </div>
      <div className="md:col-span-5 flex flex-col justify-between md:justify-end gap-4">
        <div className="aspect-[4/3] rounded-xl border border-gray-border bg-gray-100 flex items-center justify-center text-gray-400 font-museo text-sm">
          Карта места нахождения колледжа
        </div>
        <Button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Отправка…' : 'Отправить'}
        </Button>
      </div>
      {status === 'ok' && (
        <div className="col-span-full mt-4 p-3 rounded-lg bg-green-50 text-green-800 text-sm font-museo">
          Сообщение отправлено. Спасибо!
        </div>
      )}
      {status === 'error' && (
        <div className="col-span-full mt-4 p-3 rounded-lg bg-red-50 text-red-800 text-sm font-museo">
          {errMsg}
        </div>
      )}
    </form>
  );
}
