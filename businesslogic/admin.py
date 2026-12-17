from django import forms
from django.contrib import admin

from .models import SiteSetting, News, Program, Page, File, Feedback, Slider, MenuItem


# Filtering, sorting


class PageAdmin(admin.ModelAdmin):
    list_display = ["title", "order", "url", "group_name"]
    list_filter = ["group_name"]

    # HTML-содержимое страниц (в т.ч. «Профессионалитет» и «Чемпионат») правится
    # прямо здесь: делаем поле крупным и моноширинным, чтобы удобно было с разметкой.
    def formfield_for_dbfield(self, db_field, request, **kwargs):
        if db_field.name == "content":
            kwargs["widget"] = forms.Textarea(
                attrs={"rows": 30, "cols": 120, "style": "font-family: monospace;"}
            )
        return super().formfield_for_dbfield(db_field, request, **kwargs)


class SiteSettingAdmin(admin.ModelAdmin):
    # Основные данные колледжа (название, адрес, телефон, почта) для шапки,
    # подвала и контактов на сайте. Фронт ищет значения по коду, поэтому
    # у существующей настройки код менять нельзя.
    list_display = ["name", "code", "short_value"]
    ordering = ["id"]

    def get_readonly_fields(self, request, obj=None):
        return ["code"] if obj else []

    @admin.display(description="Значение")
    def short_value(self, obj):
        return obj.value if len(obj.value) <= 80 else obj.value[:80] + "…"


class FileAdmin(admin.ModelAdmin):
    list_display = ["name", "category"]
    list_filter = ["category"]


class FeedbackAdmin(admin.ModelAdmin):
    list_display = ["created_at", "email", "name", "message", "is_completed"]
    list_filter = ["is_completed"]


class SliderAdmin(admin.ModelAdmin):
    list_display = ["__str__", "kind", "order", "is_active"]
    list_editable = ["order", "is_active"]
    list_filter = ["kind", "is_active"]
    fieldsets = [
        (None, {"fields": ["kind", "order", "is_active"]}),
        ("Картинка", {"fields": ["image_desktop", "image_mobile"]}),
        ("Текст (для текстовых слайдов)", {"fields": ["title", "text", "button_text", "theme"]}),
        ("Ссылка", {"fields": ["url"]}),
    ]


class MenuSubitemInline(admin.TabularInline):
    model = MenuItem
    fk_name = "parent"
    fields = ["title", "page", "url", "column", "order", "is_active"]
    ordering = ["column", "order", "id"]
    extra = 0
    show_change_link = True
    verbose_name = "подпункт"
    verbose_name_plural = "подпункты (выпадающее меню)"

    # узкие поля и без лишних значков, чтобы строка помещалась на экран
    def formfield_for_dbfield(self, db_field, request, **kwargs):
        field = super().formfield_for_dbfield(db_field, request, **kwargs)
        style = {"title": "width: 22em", "url": "width: 16em", "page": "width: 14em", "order": "width: 4em"}
        if db_field.name in style:
            widget = getattr(field.widget, "widget", field.widget)
            widget.attrs["style"] = style[db_field.name]
        if db_field.name == "page":
            for flag in ("can_add_related", "can_change_related", "can_delete_related", "can_view_related"):
                setattr(field.widget, flag, False)
        return field


class MenuItemAdmin(admin.ModelAdmin):
    # В списке только верхний уровень; подпункты редактируются внутри раздела
    list_display = ["title", "order", "is_active", "subitems"]
    list_editable = ["order", "is_active"]
    inlines = [MenuSubitemInline]

    def get_changelist(self, request, **kwargs):
        from django.contrib.admin.views.main import ChangeList

        class TopLevel(ChangeList):
            def get_queryset(self, request):
                return super().get_queryset(request).filter(parent__isnull=True)

        return TopLevel

    def get_fields(self, request, obj=None):
        if obj and obj.parent_id:
            return ["title", "parent", "page", "url", "column", "order", "is_active"]
        return ["title", "order", "is_active", "page", "url", "sitemap_column"]

    def get_inlines(self, request, obj):
        return [] if obj and obj.parent_id else self.inlines

    @admin.display(description="Подпунктов")
    def subitems(self, obj):
        return obj.children.count() or "—"


# Register your models here.


admin.site.register(SiteSetting, SiteSettingAdmin)
admin.site.register(News)
admin.site.register(Program)
admin.site.register(Slider, SliderAdmin)
admin.site.register(Feedback, FeedbackAdmin)
admin.site.register(Page, PageAdmin)
admin.site.register(File, FileAdmin)
admin.site.register(MenuItem, MenuItemAdmin)
