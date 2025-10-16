from datetime import datetime, timedelta
from sqlmodel import Session, select
from src.visits.models import UserVisit
from src.visits.schemas import UserVisitCreate

def create_user_visit(db: Session, visit: UserVisitCreate, ip_address: str):
    one_minute_ago = datetime.utcnow() - timedelta(minutes=1)
    
    statement = select(UserVisit).where(
        UserVisit.session_id == visit.session_id,
        UserVisit.timestamp >= one_minute_ago
    )
    recent_visit = db.exec(statement).first()

    if not recent_visit:
        db_visit = UserVisit(
            session_id=visit.session_id,
            ip_address=ip_address,
            browser=visit.browser,
            os_platform=visit.os_platform
        )
        db.add(db_visit)
        db.commit()
        db.refresh(db_visit)
        return db_visit
    
    return None