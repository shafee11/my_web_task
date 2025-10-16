import sys
from pathlib import Path
from logging.config import fileConfig
from sqlalchemy import engine_from_config
from sqlalchemy import pool
from alembic import context

# Add the project's 'backend' directory parent to the Python path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

# Import the engine from your app
from src.database import engine
# Import the base model from SQLModel and your specific models
from sqlmodel import SQLModel
from src.users.models import User
from src.visits.models import UserVisit

config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Set the metadata for Alembic
target_metadata = SQLModel.metadata

def run_migrations_offline() -> None:
    context.configure(
        url=engine.url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()

def run_migrations_online() -> None:
    with engine.connect() as connection:
        context.configure(
            connection=connection, target_metadata=target_metadata
        )
        with context.begin_transaction():
            context.run_migrations()

if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()