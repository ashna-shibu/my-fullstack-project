from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db, require_role
from app.models.user import User
from app.models.ticket import Ticket
from app.schemas.admin import AgentCreate
from app.schemas.admin_user_create import AdminUserCreate
from app.schemas.user import RoleUpdate
from app.core.security import get_password_hash

router = APIRouter(tags=["Admin"])

# -----------------------------------
# ADMIN DASHBOARD STATS
# -----------------------------------
@router.get("/stats")
def admin_stats(
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    return {
        "total_users": db.query(User).count(),
        "open_tickets": db.query(Ticket).filter(Ticket.status == "OPEN").count(),
        "closed_tickets": db.query(Ticket).filter(Ticket.status == "CLOSED").count()
    }

# -----------------------------------
# LIST ALL USERS
# -----------------------------------
@router.get("/users")
def list_users(
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    users = db.query(User).all()
    return [
        {
            "id": u.id,
            "name": u.name,
            "email": u.email,
            "role": u.role
        }
        for u in users
    ]

# -----------------------------------
# CREATE CUSTOMER / USER
# -----------------------------------
@router.post("/register-user")
def admin_register_user(
    data: AdminUserCreate,
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    existing = db.query(User).filter(User.email == data.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")

    user = User(
        name=data.name,
        email=data.email,
        password=get_password_hash(data.password),
        role=data.role
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return {"message": "User created successfully"}

# -----------------------------------
# CREATE AGENT
# -----------------------------------
@router.post("/agents")
def create_agent(
    agent: AgentCreate,
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    if db.query(User).filter(User.email == agent.email).first():
        raise HTTPException(status_code=400, detail="Email already exists")

    new_agent = User(
        name=agent.name,
        email=agent.email,
        password=get_password_hash(agent.password),
        role="agent"
    )

    db.add(new_agent)
    db.commit()
    db.refresh(new_agent)

    return {"message": "Agent created successfully"}

# -----------------------------------
# LIST AGENTS
# -----------------------------------
@router.get("/agents")
def list_agents(
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    agents = db.query(User).filter(User.role == "agent").all()
    return agents

# -----------------------------------
# UPDATE USER ROLE
# -----------------------------------
@router.put("/user/{user_id}/role")
def update_user_role(
    user_id: int,
    update: RoleUpdate,
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    user.role = update.role
    db.commit()

    return {"message": "Role updated successfully"}

# -----------------------------------
# EDIT USER
# -----------------------------------
@router.put("/user/{user_id}")
def edit_user(
    user_id: int,
    data: AdminUserCreate,
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    user.name = data.name
    user.email = data.email
    db.commit()

    return {"message": "User updated successfully"}

# -----------------------------------
# DELETE USER
# -----------------------------------
@router.delete("/user/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    db.delete(user)
    db.commit()

    return {"message": "User deleted successfully"}

# -----------------------------------
# DELETE AGENT
# -----------------------------------
@router.delete("/agent/{agent_id}")
def delete_agent(
    agent_id: int,
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    agent = db.query(User).filter(
        User.id == agent_id,
        User.role == "agent"
    ).first()

    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")

    db.delete(agent)
    db.commit()

    return {"message": "Agent deleted successfully"}

# -----------------------------------
# LIST ALL TICKETS
# -----------------------------------
@router.get("/tickets")
def list_all_tickets(
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    return db.query(Ticket).all()
