from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.ticket import Ticket
from app.models.user import User


PRIORITY_ORDER = {
    "HIGH": 1,
    "MEDIUM": 2,
    "LOW": 3
}



def assign_ticket(db: Session, ticket: Ticket):
    """
    Assign ticket to the least loaded agent
    (common agent handles IT / HR / Facilities)
    """

    # Get all agents
    agents = db.query(User).filter(User.role == "agent").all()

    if not agents:
        return None

    # Find agent with least OPEN tickets
    agent_load = []
    for agent in agents:
        count = db.query(Ticket).filter(
            Ticket.agent_id == agent.id,
            Ticket.status == "OPEN"
        ).count()
        agent_load.append((agent, count))

    # Sort by least load
    agent_load.sort(key=lambda x: x[1])

    selected_agent = agent_load[0][0]
    ticket.agent_id = selected_agent.id

    return selected_agent


