
from sqlalchemy import text
from database import engine

try:
    with engine.connect() as connection:
        result = connection.execute(text("SELECT version();"))
        print("PostgreSQL Connected Successfully!")
        print(result.fetchone())

except Exception as e:
    print("Database connection failed:")
    print(e)
