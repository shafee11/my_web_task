from fastapi import APIRouter, Depends, Request, status
from sqlmodel import Session
from src.database import get_db
from src.visits.schemas import UserVisitCreate  # <-- Use new schema
from src.visits import service as visit_service

router = APIRouter()


@router.post("/track-visit", status_code=status.HTTP_204_NO_CONTENT)
def track_user_visit(
    request: Request, visit_data: UserVisitCreate, db: Session = Depends(get_db)
):  # <-- Use new schema
    ip_address = request.client.host if request.client else "unknown"
    visit_service.create_user_visit(db=db, visit=visit_data, ip_address=ip_address)
    return
