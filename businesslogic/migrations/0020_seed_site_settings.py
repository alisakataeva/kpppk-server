from django.db import migrations


# Основные данные колледжа, которые правятся в админке («Настройки») и
# выводятся на сайте в шапке, подвале и контактах.
# address / phone / email уже есть на проде; get_or_create по коду их
# не трогает, а на пустой тестовой базе создаёт с теми же значениями.
SETTINGS = [
    {
        "code": "address",
        "name": "Адрес",
        "value": "619000 Пермский край, г. Кудымкар, ул. Плеханова, 24",
    },
    {
        "code": "phone",
        "name": "Телефон",
        "value": "+7 342 604 11 08",
    },
    {
        "code": "email",
        "name": "E-Mail",
        "value": "kudkpppk@kudkpppk.permkrai.ru",
    },
    {
        "code": "header_name",
        "name": "Название колледжа (шапка сайта)",
        "value": "Коми-Пермяцкий профессионально-педагогический колледж",
    },
    {
        "code": "header_subtitle",
        "name": "Подзаголовок под названием (шапка сайта)",
        "value": "Ордена знак Почёта",
    },
    {
        "code": "footer_name",
        "name": "Название колледжа (подвал сайта)",
        "value": "Коми-Пермяцкий профессионально-педагогический колледж",
    },
]

# При откате удаляем только те настройки, которых раньше не было.
# Адрес, телефон и почта остаются: они существовали до этой миграции.
NEW_CODES = ["header_name", "header_subtitle", "footer_name"]


def create_settings(apps, schema_editor):
    SiteSetting = apps.get_model("businesslogic", "SiteSetting")
    for data in SETTINGS:
        # get_or_create: уже существующие значения (в т.ч. правки из админки) не затираем
        SiteSetting.objects.get_or_create(
            code=data["code"],
            defaults={"name": data["name"], "value": data["value"]},
        )


def delete_new_settings(apps, schema_editor):
    SiteSetting = apps.get_model("businesslogic", "SiteSetting")
    SiteSetting.objects.filter(code__in=NEW_CODES).delete()


class Migration(migrations.Migration):

    dependencies = [
        ("businesslogic", "0019_prof_thesis_plain_text"),
    ]

    operations = [
        migrations.RunPython(create_settings, delete_new_settings),
    ]
