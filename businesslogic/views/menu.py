from businesslogic.models import MenuItem


def _visible(item):
    return item.is_active and (item.page is None or item.page.is_active)


def get_menu():
    items = list(MenuItem.objects.select_related("page").order_by("order", "id"))
    result = []
    for top in (i for i in items if i.parent_id is None and _visible(i)):
        # подпункт без ссылки (например, страницу удалили) не показываем
        children = [i for i in items if i.parent_id == top.id and _visible(i) and i.link]
        columns = [
            [{"id": c.id, "title": c.title, "url": c.link} for c in children if c.column == n]
            for n in sorted({c.column for c in children})
        ]
        # раздел без ссылки и без подпунктов показывать нечего
        if not columns and not top.link:
            continue
        result.append({
            "id": top.id, "title": top.title, "url": top.link,
            "sitemap_column": top.sitemap_column, "columns": columns,
        })
    return result
