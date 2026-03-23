from typing import Optional

from pydantic import BaseModel, ConfigDict


class ItemBase(BaseModel):
    """Base item schema"""

    name: str
    description: Optional[str] = None


class ItemCreate(ItemBase):
    """Schema for creating an item"""

    pass


class ItemUpdate(ItemBase):
    """Schema for updating an item"""

    name: Optional[str] = None


class Item(ItemBase):
    """Schema for item response"""

    model_config = ConfigDict(from_attributes=True)

    id: int
