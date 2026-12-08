import re

from django.db import migrations


# Старый тезис был разбит на иконку, «— это» и текст (flex), что плохо читалось.
# Заменяем его на обычный абзац. Меняем только блок со старой структурой
# (с иконкой), так что если его уже правили в админке, правки не затрагиваются.
OLD_BLOCK = re.compile(
    r'<div class="prof-thesis">\s*<svg class="prof-thesis-icon".*?</div>',
    flags=re.S,
)

NEW_BLOCK = (
    '<p class="prof-thesis"><span class="prof-thesis-accent">Профессионалитет</span> — это '
    "образовательная программа в колледжах, которая позволит тебе стать высококвалифицированным "
    "специалистом на ведущем предприятии твоего региона.</p>"
)


def fix_thesis(apps, schema_editor):
    Page = apps.get_model("businesslogic", "Page")
    page = Page.objects.filter(code="professionalitet").first()
    if page is None:
        return
    new_content, n = OLD_BLOCK.subn(NEW_BLOCK, page.content, count=1)
    if n:
        page.content = new_content
        if page.fulltext_field and page.fulltext_field.startswith("— это"):
            page.fulltext_field = "Профессионалитет " + page.fulltext_field
        page.save(update_fields=["content", "fulltext_field"])


class Migration(migrations.Migration):

    dependencies = [
        ("businesslogic", "0018_seed_prof_champ_pages"),
    ]

    operations = [
        migrations.RunPython(fix_thesis, migrations.RunPython.noop),
    ]
