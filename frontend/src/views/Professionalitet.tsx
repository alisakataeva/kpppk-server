import { GraduationCap } from 'lucide-react';

export function Professionalitet() {
  return (
    <div className="professionalitet py-12">
      <div className="mod-inner mx-auto px-4 max-w-3xl">
        <div className="prof-logo mb-6">
          <img src="/assets/img/about-profi.svg" alt="Профессионалитет" className="h-24 w-auto block mx-auto" />
        </div>
        <div className="prof-thesis mb-6 flex items-start gap-2 text-lg font-museo text-primary leading-relaxed">
          <GraduationCap className="w-5 h-5 text-accent mt-0.5 shrink-0" />
          <span className="prof-thesis-accent font-bold">— это</span> образовательная программа в колледжах, которая позволит тебе стать высококвалифицированным специалистом на ведущем предприятии твоего региона.
        </div>
        <hr className="border-gray-border mb-6" />

        <div className="prof-info text-gray-700 font-museo leading-relaxed mb-4">
          Федеральный проект «Профессионалитет» стал одной из инициатив в области социально-экономического развития Российской Федерации до 2030 года.
        </div>
        <div className="prof-info text-gray-700 font-museo leading-relaxed mb-6">
          «Профессионалитет» направлен на то, чтобы максимально приблизить уровень образования обучающихся колледжей к потребностям рынка и нацелен на модернизацию профессионального образования, в том числе посредством внедрения адаптивных, практико-ориентированных и гибких образовательных программ.
        </div>
        <hr className="border-gray-border mb-6" />

        <ul className="prof-accent-list list-disc list-inside space-y-2 mb-6 text-gray-700 font-museo">
          <li>Актуальная рабочая профессия – в короткий срок</li>
          <li>Учеба по-новому – с упором на практику и IT</li>
          <li>Современные мастерские и высокотехнологичное оборудование</li>
          <li>Стажировки и трудоустройство в ведущие отраслевые компании страны</li>
          <li>Компетентные преподаватели с практическим опытом</li>
          <li>Программы обучения, разработанные совместно с работодателями</li>
        </ul>

        <div className="prof-info mb-6 text-gray-700 font-museo">
          <strong className="text-primary">Программа рассчитана на выпускников 9-11 классов</strong>
        </div>
        <hr className="border-gray-border mb-6" />

        <div className="prof-info mb-4 text-gray-700 font-museo">
          Перечень специальностей, реализуемых в рамках ФП «Профессионалитет» в 2026 году:
        </div>

        <div className="table prof-spec overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border border-gray-border">
            <thead>
              <tr className="bg-gray-muted">
                <th className="border border-gray-border px-3 py-2 text-xs font-museo font-bold text-primary">№ п/п</th>
                <th className="border border-gray-border px-3 py-2 text-xs font-museo font-bold text-primary">Наименование кластера</th>
                <th className="border border-gray-border px-3 py-2 text-xs font-museo font-bold text-primary">Год создания</th>
                <th className="border border-gray-border px-3 py-2 text-xs font-museo font-bold text-primary">Наименование базовой ПОО</th>
                <th className="border border-gray-border px-3 py-2 text-xs font-museo font-bold text-primary">Профессии/специальности</th>
              </tr>
            </thead>
            <tbody className="text-sm font-museo text-gray-700 divide-y divide-gray-border">
              <tr>
                <td className="border border-gray-border px-3 py-2">1</td>
                <td className="border border-gray-border px-3 py-2">Машиностроение</td>
                <td className="border border-gray-border px-3 py-2">2022</td>
                <td className="border border-gray-border px-3 py-2">ГБПОУ «Пермский техникум промышленных и информационных технологий им. Б.Г. Изгагина»</td>
                <td className="border border-gray-border px-3 py-2">15.01.32 Оператор станков с программным управлением</td>
              </tr>
              <tr>
                <td className="border border-gray-border px-3 py-2">2</td>
                <td className="border border-gray-border px-3 py-2">Педагогика</td>
                <td className="border border-gray-border px-3 py-2">2022</td>
                <td className="border border-gray-border px-3 py-2">ГБПОУ «Пермский профессионально-педагогический колледж»</td>
                <td className="border border-gray-border px-3 py-2">
                  44.02.01 Дошкольное образование<br />
                  44.02.02 Преподавание в начальных классах<br />
                  44.02.05 Коррекционная педагогика в начальном образовании
                </td>
              </tr>
              <tr>
                <td className="border border-gray-border px-3 py-2">3</td>
                <td className="border border-gray-border px-3 py-2">Топливно-энергетический комплекс</td>
                <td className="border border-gray-border px-3 py-2">2024</td>
                <td className="border border-gray-border px-3 py-2">ГБПОУ «Чайковский техникум промышленных технологий и управления»</td>
                <td className="border border-gray-border px-3 py-2">08.01.31 Электромонтажник электрических сетей и электрооборудования</td>
              </tr>
              <tr>
                <td className="border border-gray-border px-3 py-2">4</td>
                <td className="border border-gray-border px-3 py-2">Туризм и сфера услуг</td>
                <td className="border border-gray-border px-3 py-2">2025</td>
                <td className="border border-gray-border px-3 py-2">ГБПОУ «Пермский колледж предпринимательства и сервиса»</td>
                <td className="border border-gray-border px-3 py-2">
                  43.02.16 Туризм и гостеприимство<br />
                  29.02.10 Конструирование, моделирование и технология изготовления изделий легкой промышленности (по отраслям)
                </td>
              </tr>
              <tr>
                <td className="border border-gray-border px-3 py-2">5</td>
                <td className="border border-gray-border px-3 py-2">Химическая промышленность</td>
                <td className="border border-gray-border px-3 py-2">2025</td>
                <td className="border border-gray-border px-3 py-2">ГБПОУ «Пермский химико-технологический техникум»</td>
                <td className="border border-gray-border px-3 py-2">15.01.38 Оператор-наладчик металлообрабатывающих станков</td>
              </tr>
              <tr>
                <td className="border border-gray-border px-3 py-2">6</td>
                <td className="border border-gray-border px-3 py-2">Радиоэлектроника</td>
                <td className="border border-gray-border px-3 py-2">2025</td>
                <td className="border border-gray-border px-3 py-2">ГБПОУ «Пермский радиотехнический колледж»</td>
                <td className="border border-gray-border px-3 py-2">09.02.06 Сетевое и системное администрирование</td>
              </tr>
            </tbody>
          </table>
        </div>

        <hr className="border-gray-border mb-6" />

        <div className="prof-info mb-4 text-gray-700 font-museo">Информационные ресурсы:</div>
        <div className="space-y-2 mb-8">
          <div className="prof-info">
            <a href="https://япроф.рф" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline no-underline">Официальный сайт ФП «Профессионалитет»</a>
          </div>
          <div className="prof-info">
            <a href="https://edu.gov.ru/activity/main_activities/additional_vocational_education/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline no-underline">Сайт Минпросвещения России</a>
          </div>
          <div className="prof-info">
            <a href="https://firpo.ru/activities/projects/federalnyy-proekt-professionalitet/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline no-underline">ФИРПО</a>
          </div>
          <div className="prof-info">
            <a href="https://vk.com/politeh_kud" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline no-underline">Сообщество в Вконтакте</a>
          </div>
        </div>

        <hr className="border-gray-border mb-6" />

        <div className="prof-info mb-4 text-gray-700 font-museo">Документы:</div>
        <div className="prof-info">
          <a
            href="https://cc177577.tw1.ru/media/files/Соглашение_профессионалитет_ПППК_.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline no-underline"
          >
            Соглашение о партнерстве в целях создания и развития образовательных кластеров среднего профессионального образования
          </a>
        </div>
      </div>
    </div>
  );
}
