from ninja import Schema  # This MUST be at the very top, not inside the class
from typing import Optional

class PostSchema(Schema):
    id: int
    name: str
    description: str
    price: float
    image: Optional[str] = None

class TTSSchema(Schema):
    text: str