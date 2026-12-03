import type { SideMenuItem } from '@/types';

export interface MenuLink {
  order: number;
  key: string;
  title: string;
  href: string | null;
  sublinks: SideMenuItem[][];
}

export const MAIN_MENU: MenuLink[] = [
  {
    order: 0,
    key: 'college',
    title: 'Колледж',
    href: null,
    sublinks: [
      [
        { order: 1, title: 'История колледжа', href: '/page/college/history', group: 'college', code: 'history', url: '/page/college/history' },
        { order: 2, title: 'Учебная работа', href: '/page/college/academic', group: 'college', code: 'academic', url: '/page/college/academic' },
        { order: 3, title: 'Методическая работа', href: '/page/college/methodology', group: 'college', code: 'methodology', url: '/page/college/methodology' },
        { order: 4, title: 'Воспитательная работа', href: '/page/college/educational', group: 'college', code: 'educational', url: '/page/college/educational' },
        { order: 5, title: 'Психологическая служба', href: '/page/college/psychological', group: 'college', code: 'psychological', url: '/page/college/psychological' },
      ],
      [
        { order: 6, title: 'Оценка качества образования', href: '/page/college/quality-assessment', group: 'college', code: 'quality-assessment', url: '/page/college/quality-assessment' },
        { order: 7, title: 'Антикоррупционная политика', href: '/page/college/anti-corruption-policy', group: 'college', code: 'anti-corruption-policy', url: '/page/college/anti-corruption-policy' },
        { order: 8, title: 'Охрана труда', href: '/page/college/safety-health', group: 'college', code: 'safety-health', url: '/page/college/safety-health' },
        { order: 9, title: 'Информационная безопасность', href: '/page/college/information-security', group: 'college', code: 'information-security', url: '/page/college/information-security' },
        { order: 10, title: 'Профориентационная работа', href: '/page/college/career-guidance', group: 'college', code: 'career-guidance', url: '/page/college/career-guidance' },
      ],
      [
        { order: 11, title: 'Центр содействия трудоустройству выпускников', href: '/page/college/graduates-employment', group: 'college', code: 'graduates-employment', url: '/page/college/graduates-employment' },
        { order: 12, title: 'Электронная приемная', href: '/page/college/electronic-reception', group: 'college', code: 'electronic-reception', url: '/page/college/electronic-reception' },
        { order: 13, title: 'Наши достижения', href: '/page/college/achievements', group: 'college', code: 'achievements', url: '/page/college/achievements' },
        { order: 14, title: 'Доска Почета сотрудников', href: '/page/college/employee-honor', group: 'college', code: 'employee-honor', url: '/page/college/employee-honor' },
        { order: 15, title: 'Доска Почета студентов', href: '/page/college/student-honor', group: 'college', code: 'student-honor', url: '/page/college/student-honor' },
      ],
    ],
  },
  {
    order: 1,
    key: 'common_info',
    title: 'Основные сведения',
    href: null,
    sublinks: [
      [
        { order: 1, title: 'Основные сведения', href: '/page/commoninfo/index', group: 'commoninfo', code: 'index', url: '/page/commoninfo/index' },
        { order: 2, title: 'Структура и органы управления образовательной организацией', href: '/page/commoninfo/structure', group: 'commoninfo', code: 'structure', url: '/page/commoninfo/structure' },
        { order: 3, title: 'Документы', href: '/page/commoninfo/docs', group: 'commoninfo', code: 'docs', url: '/page/commoninfo/docs' },
        { order: 4, title: 'Образование', href: '/page/commoninfo/edu', group: 'commoninfo', code: 'edu', url: '/page/commoninfo/edu' },
        { order: 6, title: 'Руководство', href: '/page/commoninfo/management', group: 'commoninfo', code: 'management', url: '/page/commoninfo/management' },
        { order: 7, title: 'Педагогический состав', href: '/page/commoninfo/teachingstaff', group: 'commoninfo', code: 'teachingstaff', url: '/page/commoninfo/teachingstaff' },
      ],
      [
        { order: 8, title: 'Материально-техническое обеспечение и оснащенность образовательного процесса. Доступная среда', href: '/page/commoninfo/equipment-and-environment', group: 'commoninfo', code: 'equipment-and-environment', url: '/page/commoninfo/equipment-and-environment' },
        { order: 10, title: 'Платные образовательные услуги', href: '/page/commoninfo/paid-services', group: 'commoninfo', code: 'paid-services', url: '/page/commoninfo/paid-services' },
        { order: 11, title: 'Финансово-хозяйственная деятельность', href: '/page/commoninfo/fin-activities', group: 'commoninfo', code: 'fin-activities', url: '/page/commoninfo/fin-activities' },
        { order: 12, title: 'Вакантные места для приема (перевода) обучающихся', href: '/page/commoninfo/admission-vacancies', group: 'commoninfo', code: 'admission-vacancies', url: '/page/commoninfo/admission-vacancies' },
        { order: 13, title: 'Стипендии и меры поддержки обучающихся', href: '/page/commoninfo/scholarship', group: 'commoninfo', code: 'scholarship', url: '/page/commoninfo/scholarship' },
      ],
      [
        { order: 14, title: 'Международное сотрудничество', href: '/page/commoninfo/international', group: 'commoninfo', code: 'international', url: '/page/commoninfo/international' },
        { order: 15, title: 'Организация питания', href: '/page/commoninfo/catering', group: 'commoninfo', code: 'catering', url: '/page/commoninfo/catering' },
        { order: 16, title: 'Образовательные стандарты и требования', href: '/page/commoninfo/edu-standards', group: 'commoninfo', code: 'edu-standards', url: '/page/commoninfo/edu-standards' },
      ],
    ],
  },
  {
    order: 2,
    key: 'applicants',
    title: 'Поступающим',
    href: null,
    sublinks: [
      [
        { order: 1, title: 'Приёмная комиссия', href: '/page/applicants/admission', group: 'applicants', code: 'admission', url: '/page/applicants/admission' },
        { order: 2, title: 'Специальности и профессии', href: '/page/applicants/professions', group: 'applicants', code: 'professions', url: '/page/applicants/professions' },
        { order: 3, title: 'Вступительные испытания', href: '/page/applicants/entrance-tests', group: 'applicants', code: 'entrance-tests', url: '/page/applicants/entrance-tests' },
        { order: 4, title: 'Общежитие', href: '/page/applicants/dormitory', group: 'applicants', code: 'dormitory', url: '/page/applicants/dormitory' },
        { order: 5, title: 'Рейтинг и количество принятых заявлений', href: '/page/applicants/enrollment-rating', group: 'applicants', code: 'enrollment-rating', url: '/page/applicants/enrollment-rating' },
        { order: 6, title: 'Приказ о зачислении', href: '/page/applicants/enrollment-results', group: 'applicants', code: 'enrollment-results', url: '/page/applicants/enrollment-results' },
      ],
      [
        { order: 7, title: 'День открытых дверей', href: '/page/applicants/open-day', group: 'applicants', code: 'open-day', url: '/page/applicants/open-day' },
        { order: 8, title: 'Целевое обучение', href: '/page/applicants/contract-edu', group: 'applicants', code: 'contract-edu', url: '/page/applicants/contract-edu' },
        { order: 9, title: 'Платное обучение', href: '/page/applicants/paid-edu', group: 'applicants', code: 'paid-edu', url: '/page/applicants/paid-edu' },
        { order: 10, title: 'Профессиональное обучение', href: '/page/applicants/prof-edu', group: 'applicants', code: 'prof-edu', url: '/page/applicants/prof-edu' },
        { order: 11, title: 'Образовательное кредитование', href: '/page/applicants/loans', group: 'applicants', code: 'loans', url: '/page/applicants/loans' },
      ],
      [],
    ],
  },
  {
    order: 3,
    key: 'students',
    title: 'Студентам',
    href: null,
    sublinks: [
      [
        { order: 1, title: 'Информация для обучающихся ГБПОУ "КПППК"', href: '/page/students/info', group: 'students', code: 'info', url: '/page/students/info' },
        { order: 2, title: 'Государственная итоговая аттестация', href: '/page/students/gia', group: 'students', code: 'gia', url: '/page/students/gia' },
        { order: 3, title: 'Расписание занятий', href: '/page/students/class-schedule', group: 'students', code: 'class-schedule', url: '/page/students/class-schedule' },
        { order: 4, title: 'Памятки для студентов', href: '/page/students/tips', group: 'students', code: 'tips', url: '/page/students/tips' },
      ],
      [
        { order: 10, title: 'Расписание кружков и секций', href: '/page/students/club-schedule', group: 'students', code: 'club-schedule', url: '/page/students/club-schedule' },
        { order: 11, title: 'Студенческий спортивный клуб "Звезда" ГБПОУ "КПППК"', href: '/page/students/zvezda', group: 'students', code: 'zvezda', url: '/page/students/zvezda' },
        { order: 12, title: 'Спортивные секции', href: '/page/students/sports', group: 'students', code: 'sports', url: '/page/students/sports' },
        { order: 13, title: 'Творческие объединения', href: '/page/students/art', group: 'students', code: 'art', url: '/page/students/art' },
        { order: 14, title: 'Библиотека', href: '/page/students/library', group: 'students', code: 'library', url: '/page/students/library' },
        { order: 15, title: 'Музей', href: '/page/students/museum', group: 'students', code: 'museum', url: '/page/students/museum' },
      ],
      [
        { order: 21, title: 'Движение Первых', href: '/page/students/rddm', group: 'students', code: 'rddm', url: '/page/students/rddm' },
        { order: 22, title: 'Волонтерское движение', href: '/page/students/volonteering', group: 'students', code: 'volonteering', url: '/page/students/volonteering' },
        { order: 23, title: 'Социальная поддержка', href: '/page/students/support', group: 'students', code: 'support', url: '/page/students/support' },
      ],
    ],
  },
  {
    order: 5,
    key: 'professionalitet',
    title: 'Профессионалитет',
    href: '/prof',
    sublinks: [],
  },
  {
    order: 10,
    key: 'championship',
    title: 'Чемпионат',
    href: '/champ',
    sublinks: [],
  },
];
