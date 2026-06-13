from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List

# Token schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# User schemas
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None

class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: Optional[str] = None
    is_active: bool
    is_admin: bool

    class Config:
        from_attributes = True

class UserLogin(BaseModel):
    email: EmailStr
    password: str

# Service schemas
class ServiceCreate(BaseModel):
    title: str
    category: str
    description: str
    duration_min: int
    price: float
    image_url: Optional[str] = None

class ServiceUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    duration_min: Optional[int] = None
    price: Optional[float] = None
    image_url: Optional[str] = None

class ServiceOut(BaseModel):
    id: int
    title: str
    category: str
    description: str
    duration_min: int
    price: float
    image_url: Optional[str] = None
    date_created: datetime

    class Config:
        from_attributes = True

# Blog schemas
class BlogPostCreate(BaseModel):
    title: str
    category: str
    snippet: str
    content: str
    image_url: Optional[str] = None
    author_name: Optional[str] = None

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    snippet: Optional[str] = None
    content: Optional[str] = None
    image_url: Optional[str] = None
    author_name: Optional[str] = None

class BlogPostOut(BaseModel):
    id: int
    title: str
    category: str
    snippet: str
    content: str
    image_url: Optional[str] = None
    author_name: str
    date_created: datetime

    class Config:
        from_attributes = True

# Booking schemas
class BookingCreate(BaseModel):
    service_title: str
    service_price: float
    stylist_name: str
    booking_date: str
    booking_time: str
    client_name: str
    client_email: str
    client_phone: str
    notes: Optional[str] = None

class BookingOut(BaseModel):
    id: int
    service_title: str
    service_price: float
    stylist_name: str
    booking_date: str
    booking_time: str
    client_name: str
    client_email: str
    client_phone: str
    notes: Optional[str] = None
    date_created: datetime

    class Config:
        from_attributes = True

