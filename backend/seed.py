from app.database import engine, SessionLocal, Base
from app import models, main

# Create tables
Base.metadata.create_all(bind=engine)

# Get session
db = SessionLocal()

try:
    print("Seeding database...")
    main.seed_database(db)
    print("Database seeded successfully!")
except Exception as e:
    print(f"Error seeding database: {e}")
finally:
    db.close()
