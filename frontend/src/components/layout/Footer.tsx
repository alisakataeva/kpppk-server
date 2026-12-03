import { Link } from 'react-router-dom';
import { Map as MapIcon, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mod-outer footer-wrapper border-t border-gray-border bg-primary text-white">
      <div className="mod-inner mx-auto px-4 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-1 md:col-span-2">
            <div className="font-museo font-bold text-xl mb-4">
              Коми-Пермяцкий профессионально-педагогический колледж
            </div>
            <ul className="space-y-2 text-sm font-museo">
              <li>
                <Link to="/page/commoninfo/index" className="hover:underline">
                  Сведения об образовательной организации
                </Link>
              </li>
              <li>
                <Link to="/page/applicants/admission" className="hover:underline">
                  Абитуриентам
                </Link>
              </li>
              <li>
                <Link to="/page/students/info" className="hover:underline">
                  Студентам
                </Link>
              </li>
              <li>
                <Link to="/prof" className="hover:underline">
                  Профессионалитет
                </Link>
              </li>
              <li>
                <Link to="/champ" className="hover:underline">
                  Чемпионат
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:underline">
                  Новости
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-museo font-bold text-sm mb-3 uppercase tracking-wider">Полезные ссылки</div>
            <ul className="space-y-2 text-sm font-museo">
              <li>
                <a
                  href="https://edu.gov.ru/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:underline"
                >
                  <ExternalLink className="w-3 h-3" /> Министерство просвещения Российской Федерации
                </a>
              </li>
              <li>
                <a
                  href="http://minobr.permkrai.ru/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:underline"
                >
                  <ExternalLink className="w-3 h-3" /> Министерство образования и науки Пермского края
                </a>
              </li>
              <li>
                <a
                  href="http://iro.perm.ru/catalog.html?cid=7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:underline"
                >
                  <ExternalLink className="w-3 h-3" />
                  Институт развития образования Пермского края
                </a>
              </li>
              <li>
                <a
                  href="https://vk.com/minprosvet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:underline"
                >
                  <ExternalLink className="w-3 h-3" />
                  Официальное сообщество Минпросвещения России во ВКонтакте
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-museo font-bold text-sm mb-3 uppercase tracking-wider">Социальные сети</div>
            <div className="flex gap-3">
              <a
                href="https://vk.com/politeh_kud"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 w-fit bg-white/10 px-3 py-2 rounded-lg hover:bg-white/20 transition-colors"
              >
                <span className="font-bold text-xs">VK</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://max.ru/id8107000417_gos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 w-fit bg-white/10 px-3 py-2 rounded-lg hover:bg-white/20 transition-colors"
              >
                <span className="font-bold text-xs">MAX</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          <div className="flex flex-col justify-end md:justify-start">
            <div className="font-museo font-bold text-sm mb-3 uppercase tracking-wider hidden md:block">
              Навигация
            </div>
            <a
              href="/sitemap"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors w-fit"
            >
              <MapIcon className="w-4 h-4" /> Карта сайта
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8">
          <p className="text-sm font-museo text-white/70 text-center">
            © 2014-2026 КПППК
          </p>
        </div>
      </div>
    </footer>
  );
}
