from pydantic import BaseModel
from typing import Optional


class UserVisitCreate(BaseModel):
    session_id: str
    browser: Optional[str] = None
    os_platform: Optional[str] = None
