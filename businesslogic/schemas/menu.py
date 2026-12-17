from ninja import Schema


class MenuLinkSchema(Schema):
    id: int
    title: str
    url: str


class MenuItemOutSchema(Schema):
    id: int
    title: str
    url: str
    sitemap_column: int
    columns: list[list[MenuLinkSchema]]
