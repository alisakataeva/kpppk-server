from datetime import datetime

from django.core.exceptions import ValidationError
from django.db import models


# Create your models here.


class SiteSetting(models.Model):
    code = models.CharField(verbose_name="Код", max_length=50, unique=True)
    name = models.CharField(verbose_name="Название", max_length=50)
    value = models.TextField(verbose_name="Значение")

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "настройка"
        verbose_name_plural = "настройки"
        ordering = ["-name"]


class News(models.Model):
    title = models.CharField(verbose_name="Заголовок", max_length=250)
    text = models.TextField(verbose_name="Содержание")
    image = models.ImageField(verbose_name="Изображение")

    created_at = models.DateTimeField(verbose_name="Дата создания", null=True, blank=True)
    is_active = models.BooleanField(verbose_name="Активен", default=True)

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = "новость"
        verbose_name_plural = "новости"
        ordering = ["-created_at"]


class Program(models.Model):
    code = models.CharField(verbose_name="Код", max_length=50, unique=True)
    name = models.CharField(verbose_name="Наименование", max_length=250)
    description = models.CharField(verbose_name="Описание", max_length=500)
    image = models.ImageField(verbose_name="Изображение")

    created_at = models.DateTimeField(verbose_name="Дата создания", null=True, blank=True)
    is_active = models.BooleanField(verbose_name="Активен", default=True)

    def __str__(self):
        return self.code + " " + self.name

    class Meta:
        verbose_name = "программа"
        verbose_name_plural = "программы"
        ordering = ["-created_at"]


class Page(models.Model):
    code = models.CharField(verbose_name="Код страницы", max_length=50, unique=True)
    url = models.CharField(verbose_name="URL страницы", max_length=50)
    group = models.CharField(verbose_name="Код группы", max_length=20)
    group_name = models.CharField(verbose_name="Название группы", max_length=50, null=True, blank=True)
    title = models.CharField(verbose_name="Заголовок страницы", max_length=250)
    content = models.TextField(verbose_name="HTML содержание страницы")
    order = models.PositiveIntegerField(verbose_name="Порядок отображения в меню")
    
    created_at = models.DateTimeField(verbose_name="Дата создания", null=True, blank=True)
    is_active = models.BooleanField(verbose_name="Активен", default=True)
    fulltext_field = models.TextField(verbose_name="Поле для полнотекстового поиска", max_length=500, null=True, blank=True)

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = "страница"
        verbose_name_plural = "страницы"

    
# 


FILE_CATEGORY_CHOICES = [
    ('history', 'История колледжа'),
    ('academic', 'Учебная работа'),
    ('methodology', 'Методическая работа'),
    ('educational', 'Воспитательная работа'),
    ('psychological', 'Психологическая служба'),
    ('quality-assessment', 'Оценка качества образования'),
    ('anticorruption', 'Антикоррупционная политика'),
    ('safety-health', 'Охрана труда'),
    ('information-security', 'Информационная безопасность'),
    ('career-guidance', 'Профориентационная работа'),
    ('graduates-employment', 'Центр содействия трудоустройству выпускников'),
    ('electronic-reception', 'Электронная приемная'),
    ('achievements', 'Наши достижения'),
    ('employee-honor', 'Доска Почета сотрудников'),
    ('student-honor', 'Доска Почета студентов'),

    ('commoninfo', 'Основные сведения'),
    ('structure', 'Структура и органы управления'),
    ('documents', 'Основная документация'),
    ('education', 'Образование'),
    ('management', 'Руководство и педагогический состав'),
    ('equipment', 'Материально-техническое обеспечение. Доступная среда'),
    ('paidservices', 'Платные образовательные услуги'),
    ('finance', 'Финансово-хозяйственная деятельность'),
    ('vacancies', 'Вакантные места'),
    ('scholarship', 'Стипендии'),
    ('international', 'Международное сотрудничество'),
    ('catering', 'Организация питания'),
    ('standards', 'Образовательные стандарты и требования'),

    ('admission', 'Приёмная комиссия'),
    ('professions', 'Специальности и профессии'),
    ('entrance-tests', 'Вступительные испытания'),
    ('dormitory', 'Общежитие'),
    ('enrollment-rating', 'Рейтинг и количество принятых заявлений'),
    ('enrollment-results', 'Приказ о зачислении'),
    ('open-day', 'День открытых дверей'),
    ('contract-edu', 'Целевое обучение'),
    ('paid-edu', 'Платное обучение'),
    ('prof-edu', 'Профессиональное обучение'),
    ('loans', 'Образовательное кредитование'),

    ('students-info', 'Информация для обучающихся'),
    ('gia', 'Государственная итоговая аттестация'),
    ('class-schedule', 'Расписание занятий'),
    ('students-tips', 'Памятки для студентов'),
    ('club_schedule', 'Расписание кружков и секций'),
    ('club_zvezda', 'Студенческий спортивный клуб "Звезда"'),
    ('sports', 'Спортивные секции'),
    ('arts', 'Творческие объединения'),
    ('library', 'Библиотека'),
    ('museum', 'Музей'),
    ('rddm', 'Движение Первых'),
    ('volonteering', 'Волонтерское движение'),
    ('support', 'Социальная поддержка'),
    
    ('professionalitet', 'Профессионалитет'),
    ('championship', 'Чемпионат'),
]


class File(models.Model):
    category = models.CharField(verbose_name="Категория", max_length=20, choices=FILE_CATEGORY_CHOICES, null=True, blank=True)
    name = models.CharField(verbose_name="Название", max_length=250)
    file = models.FileField(verbose_name="Файл", upload_to="files")

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "файл"
        verbose_name_plural = "файлы"
        ordering = ["-name"]


class Feedback(models.Model):
    name = models.CharField(verbose_name="Имя отправителя", max_length=50)
    email = models.CharField(verbose_name="Email отправителя", max_length=50)
    message = models.TextField(verbose_name="Сообщение")
    
    created_at = models.DateTimeField(verbose_name="Дата создания", default=datetime.now)
    is_completed = models.BooleanField(verbose_name="Заявка обработана", default=False)

    def __str__(self):
        return self.email

    class Meta:
        verbose_name = "заявка"
        verbose_name_plural = "заявки"


class Slider(models.Model):
    KIND_IMAGE = "image"
    KIND_TEXT = "text"
    KIND_CHOICES = [
        (KIND_IMAGE, "Картинка"),
        (KIND_TEXT, "Текст"),
    ]

    THEME_BLUE = "blue"
    THEME_DARK = "dark"
    THEME_LIGHT = "light"
    THEME_CHOICES = [
        (THEME_BLUE, "Синий"),
        (THEME_DARK, "Тёмный"),
        (THEME_LIGHT, "Светлый"),
    ]

    kind = models.CharField(
        verbose_name="Тип слайда", max_length=10, choices=KIND_CHOICES, default=KIND_IMAGE
    )

    # Картинки. У слайда-картинки обязательна версия для ПК.
    # У текстового слайда они необязательны и работают как фон.
    image_desktop = models.ImageField(
        verbose_name="Изображение на ПК", blank=True, null=True,
        help_text="Рекомендуется 1920×400 px",
    )
    image_mobile = models.ImageField(
        verbose_name="Изображение на телефонах", blank=True, null=True,
        help_text="Рекомендуется 1000×600 px. Если не загружено, на телефоне покажется версия для ПК",
    )

    # Текст (для текстовых слайдов)
    title = models.CharField(verbose_name="Заголовок", max_length=150, blank=True)
    text = models.TextField(verbose_name="Текст", blank=True)
    button_text = models.CharField(
        verbose_name="Текст кнопки", max_length=50, blank=True,
        help_text="Кнопка появится, только если указана ссылка",
    )
    theme = models.CharField(
        verbose_name="Цветовая тема", max_length=10, choices=THEME_CHOICES, default=THEME_BLUE
    )

    url = models.CharField(verbose_name="Ссылка", max_length=250, blank=True)
    order = models.PositiveIntegerField(verbose_name="Порядок отображения", default=0)

    created_at = models.DateTimeField(verbose_name="Дата создания", default=datetime.now)
    is_active = models.BooleanField(verbose_name="Активный слайд", default=True)

    def clean(self):
        errors = {}
        if self.kind == self.KIND_IMAGE:
            if not self.image_desktop:
                errors["image_desktop"] = "Для слайда-картинки нужно изображение на ПК"
        elif self.kind == self.KIND_TEXT:
            if not self.title.strip():
                errors["title"] = "Для текстового слайда нужен заголовок"
        if self.button_text.strip() and not self.url.strip():
            errors["url"] = "Укажите ссылку, иначе кнопка не нужна"
        if errors:
            raise ValidationError(errors)

    def __str__(self):
        return self.title or self.url or f"Слайд №{self.pk}"

    class Meta:
        verbose_name = "слайд"
        verbose_name_plural = "слайды"
        ordering = ["order", "id"]


class MenuItem(models.Model):
    """Пункт главного меню. Уровней ровно два: пункт и его подпункты."""

    COLUMN_CHOICES = [(i, f"Колонка {i}") for i in range(1, 5)]
    SITEMAP_CHOICES = [(2, "Средняя колонка"), (3, "Правая колонка")]

    title = models.CharField(verbose_name="Название", max_length=250)
    parent = models.ForeignKey(
        "self", verbose_name="Раздел меню", null=True, blank=True,
        on_delete=models.CASCADE, related_name="children",
        limit_choices_to={"parent__isnull": True},
        help_text="Пусто для пункта верхнего уровня",
    )
    page = models.ForeignKey(
        Page, verbose_name="Страница сайта", null=True, blank=True, on_delete=models.SET_NULL,
    )
    url = models.CharField(
        verbose_name="Или ссылка", max_length=250, blank=True,
        help_text="Например /champ или https://…, если это не страница сайта",
    )
    column = models.PositiveSmallIntegerField(verbose_name="Колонка", choices=COLUMN_CHOICES, default=1)
    sitemap_column = models.PositiveSmallIntegerField(
        verbose_name="Колонка на карте сайта", choices=SITEMAP_CHOICES, default=3,
    )
    order = models.PositiveIntegerField(verbose_name="Порядок", default=0)
    is_active = models.BooleanField(verbose_name="Показывать", default=True)

    @property
    def link(self):
        return self.page.url if self.page else self.url.strip()

    def clean(self):
        if self.page and self.url.strip():
            raise ValidationError("Выберите что-то одно: страницу сайта или ссылку")
        if self.url.strip() and not self.url.strip().startswith(("/", "https://", "http://")):
            raise ValidationError({"url": "Ссылка должна начинаться с / или https://"})
        if self.parent_id:
            if self.parent_id == self.pk or self.parent.parent_id:
                raise ValidationError({"parent": "В меню только два уровня"})
            if self.pk and self.children.exists():
                raise ValidationError({"parent": "У этого пункта есть подпункты, его нельзя вложить"})
            if not self.page and not self.url.strip():
                raise ValidationError("Подпункту нужна страница или ссылка")

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = "пункт меню"
        verbose_name_plural = "главное меню"
        ordering = ["order", "id"]
