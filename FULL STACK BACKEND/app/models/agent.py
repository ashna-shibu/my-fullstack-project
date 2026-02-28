# app/models/agent.py

"""
Agent is a logical role, not a separate database table.
An Agent is a User with role='agent'.
This file exists only for clarity and documentation.
"""

from app.models.user import User

Agent = User
