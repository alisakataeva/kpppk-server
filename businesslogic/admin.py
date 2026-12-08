from django import forms
from django.contrib import admin

from .models import SiteSetting, News, Program, Page, File, Feedback, Slider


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


# Register your models here.


admin.site.register(SiteSetting, SiteSettingAdmin)
admin.site.register(News)
admin.site.register(Program)
admin.site.register(Slider, SliderAdmin)
admin.site.register(Feedback, FeedbackAdmin)
admin.site.register(Page, PageAdmin)
admin.site.register(File, FileAdmin)
