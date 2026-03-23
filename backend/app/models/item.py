from sqlalchemy import Column, Integer, String, Text

from app.core.database import Base


class Item(Base):
    """Item database model"""

    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
