from django.db import migrations

# Меню, которое раньше было вписано во фронт (src/data/mainMenu.ts):
# (название, ссылка, колонка на карте сайта, [колонки подпунктов])
MENU = [('Колледж',
  '',
  3,
  [[('История колледжа', '/page/college/history'),
    ('Учебная работа', '/page/college/academic'),
    ('Методическая работа', '/page/college/methodology'),
    ('Воспитательная работа', '/page/college/educational'),
    ('Психологическая служба', '/page/college/psychological')],
   [('Оценка качества образования', '/page/college/quality-assessment'),
    ('Антикоррупционная политика', '/page/college/anti-corruption-policy'),
    ('Охрана труда', '/page/college/safety-health'),
    ('Информационная безопасность', '/page/college/information-security'),
    ('Профориентационная работа', '/page/college/career-guidance')],
   [('Центр карьеры', '/page/college/graduates-employment'),
    ('Электронная приемная', '/page/college/electronic-reception'),
    ('Наши достижения', '/page/college/achievements'),
    ('Доска Почета сотрудников', '/page/college/employee-honor'),
    ('Доска Почета студентов', '/page/college/student-honor')]]),
 ('Основные сведения',
  '',
  2,
  [[('Основные сведения', '/page/commoninfo/index'),
    ('Структура и органы управления образовательной организацией', '/page/commoninfo/structure'),
    ('Документы', '/page/commoninfo/docs'),
    ('Образование', '/page/commoninfo/edu'),
    ('Руководство', '/page/commoninfo/management'),
    ('Педагогический состав', '/page/commoninfo/teachingstaff')],
   [('Материально-техническое обеспечение и оснащенность образовательного процесса. Доступная среда',
     '/page/commoninfo/equipment-and-environment'),
    ('Платные образовательные услуги', '/page/commoninfo/paid-services'),
    ('Финансово-хозяйственная деятельность', '/page/commoninfo/fin-activities'),
    ('Вакантные места для приема (перевода) обучающихся', '/page/commoninfo/admission-vacancies'),
    ('Стипендии и меры поддержки обучающихся', '/page/commoninfo/scholarship')],
   [('Международное сотрудничество', '/page/commoninfo/international'),
    ('Организация питания', '/page/commoninfo/catering'),
    ('Образовательные стандарты и требования', '/page/commoninfo/edu-standards')]]),
 ('Поступающим',
  '',
  3,
  [[('Приёмная комиссия', '/page/applicants/admission'),
    ('Специальности и профессии', '/page/applicants/professions'),
    ('Вступительные испытания', '/page/applicants/entrance-tests'),
    ('Общежитие', '/page/applicants/dormitory'),
    ('Рейтинг и количество принятых заявлений', '/page/applicants/enrollment-rating'),
    ('Приказ о зачислении', '/page/applicants/enrollment-results')],
   [('День открытых дверей', '/page/applicants/open-day'),
    ('Целевое обучение', '/page/applicants/contract-edu'),
    ('Платное обучение', '/page/applicants/paid-edu'),
    ('Профессиональное обучение', '/page/applicants/prof-edu'),
    ('Образовательное кредитование', '/page/applicants/loans')],
   []]),
 ('Студентам',
  '',
  3,
  [[('Информация для обучающихся ГБПОУ "КПППК"', '/page/students/info'),
    ('Государственная итоговая аттестация', '/page/students/gia'),
    ('Расписание занятий', '/page/students/class-schedule'),
    ('Памятки для студентов', '/page/students/tips')],
   [('Расписание кружков и секций', '/page/students/club-schedule'),
    ('Студенческий спортивный клуб "Звезда" ГБПОУ "КПППК"', '/page/students/zvezda'),
    ('Спортивные секции', '/page/students/sports'),
    ('Творческие объединения', '/page/students/art'),
    ('Электронная информационно-образовательная среда', '/page/students/library'),
    ('Музей', '/page/students/museum')],
   [('Движение Первых', '/page/students/rddm'),
    ('Волонтерское движение', '/page/students/volonteering'),
    ('Социальная поддержка', '/page/students/support'),
    ('ЭПОС / СФЕРУМ', '/page/students/epos-sferum')]]),
 ('Профессионалитет', '/prof', 3, []),
 ('Чемпионат', '/champ', 3, [])]


def seed(apps, schema_editor):
    MenuItem = apps.get_model("businesslogic", "MenuItem")
    Page = apps.get_model("businesslogic", "Page")
    if MenuItem.objects.exists():
        return

    def target(url):
        page = Page.objects.filter(url=url).first() if url else None
        return {"page": page, "url": "" if page else url}

    for i, (title, url, sitemap_column, columns) in enumerate(MENU, 1):
        top = MenuItem.objects.create(
            title=title, order=i * 10, sitemap_column=sitemap_column, **target(url)
        )
        order = 0
        for column, links in enumerate(columns, 1):
            for child_title, child_url in links:
                order += 10
                MenuItem.objects.create(
                    title=child_title, parent=top, column=column, order=order, **target(child_url)
                )


class Migration(migrations.Migration):
    dependencies = [("businesslogic", "0021_menuitem")]
    operations = [migrations.RunPython(seed, migrations.RunPython.noop)]
