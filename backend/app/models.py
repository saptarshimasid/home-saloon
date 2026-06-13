from sqlalchemy import Column, Integer, String, Boolean, Text, DateTime, Float
from datetime import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    is_active = Column(Boolean, default=True)
    is_admin = Column(Boolean, default=False)

class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, unique=True, nullable=False)
    category = Column(String, nullable=False) # e.g. "Hair", "Nails", "Face", "Body"
    description = Column(Text)
    duration_min = Column(Integer, nullable=False)
    price = Column(Float, nullable=False)
    image_url = Column(String)
    date_created = Column(DateTime, default=datetime.utcnow)

class BlogPost(Base):
    __tablename__ = "blog_posts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, unique=True, nullable=False)
    category = Column(String, nullable=False) # e.g. "Skincare", "Styling"
    snippet = Column(Text)
    content = Column(Text)
    image_url = Column(String)
    author_name = Column(String, default="Luxe Salon Expert")
    date_created = Column(DateTime, default=datetime.utcnow)

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    service_title = Column(String, nullable=False)
    service_price = Column(Float, nullable=False)
    stylist_name = Column(String, nullable=False)
    booking_date = Column(String, nullable=False)
    booking_time = Column(String, nullable=False)
    client_name = Column(String, nullable=False)
    client_email = Column(String, nullable=False)
    client_phone = Column(String, nullable=False)
    notes = Column(Text, nullable=True)
    date_created = Column(DateTime, default=datetime.utcnow)

