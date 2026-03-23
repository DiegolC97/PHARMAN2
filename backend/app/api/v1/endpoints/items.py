from typing import List

from fastapi import APIRouter, HTTPException, status

from app.schemas.item import Item, ItemCreate

router = APIRouter()

# In-memory storage for demo purposes
items_db = []


@router.get("/", response_model=List[Item])
async def get_items():
    """Get all items"""
    return items_db


@router.get("/{item_id}", response_model=Item)
async def get_item(item_id: int):
    """Get item by ID"""
    for item in items_db:
        if item["id"] == item_id:
            return item
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Item with id {item_id} not found",
    )


@router.post("/", response_model=Item, status_code=status.HTTP_201_CREATED)
async def create_item(item: ItemCreate):
    """Create new item"""
    new_item = {
        "id": len(items_db) + 1,
        "name": item.name,
        "description": item.description,
    }
    items_db.append(new_item)
    return new_item


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_item(item_id: int):
    """Delete item by ID"""
    for index, item in enumerate(items_db):
        if item["id"] == item_id:
            items_db.pop(index)
            return
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Item with id {item_id} not found",
    )
