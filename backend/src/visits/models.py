import uuid
from datetime import datetime
from typing import Optional
from sqlmodel import Field, SQLModel


class UserVisit(SQLModel, table=True):
    id: uuid.UUID = Field(
        default_factory=uuid.uuid4, primary_key=True, index=True, nullable=False
    )
    session_id: str = Field(index=True)
    ip_address: str
    browser: Optional[str] = Field(default=None)  # <-- New column
    os_platform: Optional[str] = Field(default=None)  # <-- New column
    timestamp: datetime = Field(default_factory=datetime.utcnow)
