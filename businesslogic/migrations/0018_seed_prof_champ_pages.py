import re

from django.db import migrations
from django.utils import timezone


GROUP = "standalone"
GROUP_NAME = "Отдельные страницы"

PROF_HTML = """<div class="prof-logo">
  <img src="/static/assets/img/about-profi.svg" alt="Профессионалитет">
</div>

<div class="prof-thesis">
  <svg class="prof-thesis-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>
  <span class="prof-thesis-accent">— это</span> образовательная программа в колледжах, которая позволит тебе стать высококвалифицированным специалистом на ведущем предприятии твоего региона.
</div>

<hr>

<p>Федеральный проект «Профессионалитет» стал одной из инициатив в области социально-экономического развития Российской Федерации до 2030 года.</p>
<p>«Профессионалитет» направлен на то, чтобы максимально приблизить уровень образования обучающихся колледжей к потребностям рынка и нацелен на модернизацию профессионального образования, в том числе посредством внедрения адаптивных, практико-ориентированных и гибких образовательных программ.</p>

<hr>

<ul>
  <li>Актуальная рабочая профессия – в короткий срок</li>
  <li>Учеба по-новому – с упором на практику и IT</li>
  <li>Современные мастерские и высокотехнологичное оборудование</li>
  <li>Стажировки и трудоустройство в ведущие отраслевые компании страны</li>
  <li>Компетентные преподаватели с практическим опытом</li>
  <li>Программы обучения, разработанные совместно с работодателями</li>
</ul>

<p><strong>Программа рассчитана на выпускников 9-11 классов</strong></p>

<hr>

<p>Перечень специальностей, реализуемых в рамках ФП «Профессионалитет» в 2026 году:</p>

<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th>№ п/п</th>
        <th>Наименование кластера</th>
        <th>Год создания</th>
        <th>Наименование базовой ПОО</th>
        <th>Профессии/специальности</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Машиностроение</td>
        <td>2022</td>
        <td>ГБПОУ «Пермский техникум промышленных и информационных технологий им. Б.Г. Изгагина»</td>
        <td>15.01.32 Оператор станков с программным управлением</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Педагогика</td>
        <td>2022</td>
        <td>ГБПОУ «Пермский профессионально-педагогический колледж»</td>
        <td>
          44.02.01 Дошкольное образование<br>
          44.02.02 Преподавание в начальных классах<br>
          44.02.05 Коррекционная педагогика в начальном образовании
        </td>
      </tr>
      <tr>
        <td>3</td>
        <td>Топливно-энергетический комплекс</td>
        <td>2024</td>
        <td>ГБПОУ «Чайковский техникум промышленных технологий и управления»</td>
        <td>08.01.31 Электромонтажник электрических сетей и электрооборудования</td>
      </tr>
      <tr>
        <td>4</td>
        <td>Туризм и сфера услуг</td>
        <td>2025</td>
        <td>ГБПОУ «Пермский колледж предпринимательства и сервиса»</td>
        <td>
          43.02.16 Туризм и гостеприимство<br>
          29.02.10 Конструирование, моделирование и технология изготовления изделий легкой промышленности (по отраслям)
        </td>
      </tr>
      <tr>
        <td>5</td>
        <td>Химическая промышленность</td>
        <td>2025</td>
        <td>ГБПОУ «Пермский химико-технологический техникум»</td>
        <td>15.01.38 Оператор-наладчик металлообрабатывающих станков</td>
      </tr>
      <tr>
        <td>6</td>
        <td>Радиоэлектроника</td>
        <td>2025</td>
        <td>ГБПОУ «Пермский радиотехнический колледж»</td>
        <td>09.02.06 Сетевое и системное администрирование</td>
      </tr>
    </tbody>
  </table>
</div>

<hr>

<p>Информационные ресурсы:</p>
<ul class="link-list">
  <li><a href="https://япроф.рф" target="_blank" rel="noopener noreferrer">Официальный сайт ФП «Профессионалитет»</a></li>
  <li><a href="https://edu.gov.ru/activity/main_activities/additional_vocational_education/" target="_blank" rel="noopener noreferrer">Сайт Минпросвещения России</a></li>
  <li><a href="https://firpo.ru/activities/projects/federalnyy-proekt-professionalitet/" target="_blank" rel="noopener noreferrer">ФИРПО</a></li>
  <li><a href="https://vk.com/politeh_kud" target="_blank" rel="noopener noreferrer">Сообщество в Вконтакте</a></li>
</ul>

<hr>

<p>Документы:</p>
<ul class="link-list">
  <li><a href="https://cc177577.tw1.ru/media/files/Соглашение_профессионалитет_ПППК_.pdf" target="_blank" rel="noopener noreferrer">Соглашение о партнерстве в целях создания и развития образовательных кластеров среднего профессионального образования</a></li>
</ul>
"""

CHAMP_HTML = """<div class="champ-logo">
  <a href="https://pro.firpo.ru/" target="_blank" rel="noopener noreferrer">
    <img src="/static/assets/img/champ-logo.png" alt="Чемпионат">
  </a>
</div>

<div class="champ-thesis">
  ГБПОУ «КПППК» является центром развития компетенций Всероссийского чемпионатного движения по профессиональному мастерству «Профессионалы» в Пермском крае
</div>

<div class="champ-courses">
  <div class="champ-course">
    <div class="champ-course-name">РЭЧ 26 Столярное дело</div>
    <div class="champ-course-docs"><a href="#">Документы</a></div>
  </div>
  <div class="champ-course">
    <div class="champ-course-name">РЭЧ 2026 Сантехника и отопление</div>
    <div class="champ-course-docs"><a href="#">Документы</a></div>
  </div>
</div>

<hr>

<div class="champ-header">Движение «Профессионалы» — это:</div>

<ul class="champ-accent-list">
  <li>
    <div class="champ-accent-title">3 этапа соревнований</div>
    <div class="champ-accent-text">Пройди региональный и итоговый (межрегиональный) этап, прими участие в Финале</div>
  </li>
  <li>
    <div class="champ-accent-title">296 компетенций</div>
    <div class="champ-accent-text">Производство и инженерные технологии, сельское хозяйство и аграрные технологии, строительство и строительные технологии и другие — принять участие сможет каждый профессионал!</div>
  </li>
  <li>
    <div class="champ-accent-title">&gt; 7500 предприятий-партнеров</div>
    <div class="champ-accent-text">Профессионалы разрабатывают конкурсные задания, оценивают работу участников и предоставляют начало карьерного пути</div>
  </li>
</ul>

<div class="champ-join">
  <a href="https://pro.firpo.ru/" target="_blank" rel="noopener noreferrer">
    <img src="/static/assets/img/champ-join.png" alt="Присоединиться">
  </a>
</div>

<hr>

<p>Документы:</p>
<ul class="link-list is-small">
  <li><a href="https://disk.yandex.ru/i/e0QWOiYRT5iU1A" target="_blank" rel="noopener noreferrer">Положение об организации и проведении внутреннего отбора регионального этапа чемпионата по профессиональному мастерству «Профессионалы» и чемпионата высоких технологий в ПК</a></li>
  <li><a href="https://disk.yandex.ru/i/11wTztbiX0JcVg" target="_blank" rel="noopener noreferrer">Положение о Всероссийском чемпионатном движении по профессиональному мастерству</a></li>
  <li><a href="https://disk.yandex.ru/i/Y8NXRbDEEKYuyw" target="_blank" rel="noopener noreferrer">Положение об этике поведения на чемпионате</a></li>
  <li><a href="https://disk.yandex.ru/i/qQKBdlqQhVfPxA" target="_blank" rel="noopener noreferrer">Приказ МО ПК о региональном координационном центре, региональном центре развития и центрах развития компетенций Всероссийского чемпионата</a></li>
  <li><a href="https://disk.yandex.ru/i/sH3C-yv2fdgcIA" target="_blank" rel="noopener noreferrer">Приказ МО ПК о проведении регионального этапа чемпионата по профессиональному мастерству «Профессионалы» в 2026 г.</a></li>
</ul>
"""

PAGES = [
    {
        "code": "professionalitet",
        "url": "/prof",
        "title": "Профессионалитет",
        "content": PROF_HTML,
        "order": 1,
    },
    {
        "code": "championship",
        "url": "/champ",
        "title": "Чемпионат",
        "content": CHAMP_HTML,
        "order": 2,
    },
]


def _plain_text(html: str) -> str:
    text = re.sub(r"<svg.*?</svg>", " ", html, flags=re.S)
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", text).strip()[:500]


def create_pages(apps, schema_editor):
    Page = apps.get_model("businesslogic", "Page")
    for data in PAGES:
        # get_or_create: если страница с таким кодом уже есть, её правки не затираем
        Page.objects.get_or_create(
            code=data["code"],
            defaults={
                "url": data["url"],
                "group": GROUP,
                "group_name": GROUP_NAME,
                "title": data["title"],
                "content": data["content"],
                "order": data["order"],
                "created_at": timezone.now(),
                "is_active": True,
                "fulltext_field": _plain_text(data["content"]),
            },
        )


def delete_pages(apps, schema_editor):
    Page = apps.get_model("businesslogic", "Page")
    Page.objects.filter(code__in=[p["code"] for p in PAGES], group=GROUP).delete()


class Migration(migrations.Migration):

    dependencies = [
        ("businesslogic", "0017_slider_kinds_and_text"),
    ]

    operations = [
        migrations.RunPython(create_pages, delete_pages),
    ]
