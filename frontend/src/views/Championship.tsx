import { Link } from 'react-router-dom';

export function Championship() {
  return (
    <div className="championship py-12">
      <div className="mod-inner mx-auto px-4 max-w-3xl">
        <div className="champ-logo mb-6 text-center">
          <a href="https://pro.firpo.ru/" target="_blank" rel="noopener noreferrer" className="no-underline">
            <img src="/assets/img/champ-logo.png" alt="Чемпионат" className="h-16 w-auto block mx-auto" />
          </a>
        </div>

        <div className="champ-thesis mb-8 text-lg font-museo text-primary font-semibold text-center">
          ГБПОУ «КПППК» является центром развития компетенций Всероссийского чемпионатного движения по профессиональному мастерству «Профессионалы» в Пермском крае
        </div>

        <div className="champ-courses mb-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="champ-course is-joinery border border-gray-border rounded-xl p-5 flex flex-col">
            <div className="champ-course-name font-museo font-bold text-primary text-lg mb-1">РЭЧ 26 Столярное дело</div>
            <div className="champ-course-docs mt-auto">
              <Link to="#" className="text-accent text-sm font-museo no-underline hover:underline">Документы</Link>
            </div>
          </div>
          <div className="champ-course is-plumbery border border-gray-border rounded-xl p-5 flex flex-col">
            <div className="champ-course-name font-museo font-bold text-primary text-lg mb-1">РЭЧ 2026 Сантехника и отопление</div>
            <div className="champ-course-docs mt-auto">
              <Link to="#" className="text-accent text-sm font-museo no-underline hover:underline">Документы</Link>
            </div>
          </div>
        </div>

        <hr className="border-gray-border mb-8" />

        <div className="champ-header mb-4 font-museo font-bold text-xl text-primary">Движение «Профессионалы» — это:</div>

        <ul className="champ-accent-list space-y-4 mb-10 list-disc list-inside text-gray-700 font-museo leading-relaxed">
          <li>
            <div>
              <div className="font-bold text-primary">3 этапа соревнований</div>
              <div className="text-sm text-gray-600">Пройди региональный и итоговый (межрегиональный) этап, прими участие в Финале</div>
            </div>
          </li>
          <li>
            <div>
              <div className="font-bold text-primary">296 компетенций</div>
              <div className="text-sm text-gray-600">Производство и инженерные технологии, сельское хозяйство и аграрные технологии, строительство и строительные технологии и другие — принять участие сможет каждый профессионал!</div>
            </div>
          </li>
          <li>
            <div>
              <div className="font-bold text-primary">&gt; 7500 предприятий-партнеров</div>
              <div className="text-sm text-gray-600">Профессионалы разрабатывают конкурсные задания, оценивают работу участников и предоставляют начало карьерного пути</div>
            </div>
          </li>
        </ul>

        <div className="champ-join mb-10 text-center">
          <a href="https://pro.firpo.ru/" target="_blank" rel="noopener noreferrer" className="no-underline inline-block">
            <img src="/assets/img/champ-join.png" alt="Присоединиться" className="h-20 w-auto" />
          </a>
        </div>

        <hr className="border-gray-border mb-8" />

        <div className="champ-info mb-3 text-gray-700 font-museo">Документы:</div>
        <div className="space-y-3">
          <div className="champ-info">
            <a href="https://disk.yandex.ru/i/e0QWOiYRT5iU1A" target="_blank" rel="noopener noreferrer" className="text-accent no-underline hover:underline text-sm font-museo">Положение об организации и проведении внутреннего отбора регионального этапа чемпионата по профессиональному мастерству "Профессионалы" и чемпионата высоких технологий в ПК</a>
          </div>
          <div className="champ-info">
            <a href="https://disk.yandex.ru/i/11wTztbiX0JcVg" target="_blank" rel="noopener noreferrer" className="text-accent no-underline hover:underline text-sm font-museo">Положение о Всероссийском championshipном движении по профессиональному мастерству</a>
          </div>
          <div className="champ-info">
            <a href="https://disk.yandex.ru/i/Y8NXRbDEEKYuyw" target="_blank" rel="noopener noreferrer" className="text-accent no-underline hover:underline text-sm font-museo">Положение об этике поведения на чемпионате</a>
          </div>
          <div className="champ-info">
            <a href="https://disk.yandex.ru/i/qQKBdlqQhVfPxA" target="_blank" rel="noopener noreferrer" className="text-accent no-underline hover:underline text-sm font-museo">Приказ МО ПК о региональном координационном центре, региональном центре развития и центрах развития компетенций Всероссийского чемпионата</a>
          </div>
          <div className="champ-info">
            <a href="https://disk.yandex.ru/i/sH3C-yv2fdgcIA" target="_blank" rel="noopener noreferrer" className="text-accent no-underline hover:underline text-sm font-museo">Приказ МО ПК о проведении регионального этапа чемпионата по профессиональному мастерству "Профессионалы" в 2026 г.</a>
          </div>
        </div>
      </div>
    </div>
  );
}
