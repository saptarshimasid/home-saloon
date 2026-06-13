import os
from datetime import datetime, timedelta
from typing import List, Optional

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
import bcrypt
import jwt

from .database import engine, get_db, Base
from . import models, schemas

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Luxe Salon REST API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, lock this down to specific domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Authentication Config
SECRET_KEY = os.getenv("SECRET_KEY", "luxesalon_super_secret_jwt_key_2026")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login-form")

# Auth helpers
def get_password_hash(password: str) -> str:
    pwd_bytes = password.encode('utf-8')
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(pwd_bytes, salt)
    return hashed.decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        password_bytes = plain_password.encode('utf-8')
        hashed_bytes = hashed_password.encode('utf-8')
        return bcrypt.checkpw(password_bytes, hashed_bytes)
    except Exception:
        return False


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

async def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> models.User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except jwt.PyJWTError:
        raise credentials_exception
    
    user = db.query(models.User).filter(models.User.email == email).first()
    if user is None:
        raise credentials_exception
    return user

# REST API Endpoints

@app.post("/api/auth/register", response_model=schemas.UserOut, status_code=status.HTTP_201_CREATED)
def register_user(user_in: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user_in.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user_in.password)
    
    is_admin = False
    if user_in.email.lower() == "saptarshimasid@gmail.com":
        is_admin = True
        
    user = models.User(
        email=user_in.email,
        hashed_password=hashed_password,
        full_name=user_in.full_name,
        is_admin=is_admin
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@app.post("/api/auth/login", response_model=schemas.Token)
def login_user(login_in: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == login_in.email).first()
    if not user or not verify_password(login_in.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    access_token = create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

# Form endpoint for Swagger UI OAuth2 compatibility
@app.post("/api/auth/login-form", response_model=schemas.Token, include_in_schema=False)
def login_user_form(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    access_token = create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/auth/me", response_model=schemas.UserOut)
def get_me(current_user: models.User = Depends(get_current_user)):
    return current_user

# Services Endpoints
@app.get("/api/services", response_model=List[schemas.ServiceOut])
def get_services(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(models.Service)
    if category:
        query = query.filter(models.Service.category.ilike(category))
    return query.all()

@app.post("/api/services", response_model=schemas.ServiceOut, status_code=status.HTTP_201_CREATED)
def create_service(service_in: schemas.ServiceCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only administrators can manage services")
    
    db_service = models.Service(**service_in.dict())
    db.add(db_service)
    db.commit()
    db.refresh(db_service)
    return db_service

@app.put("/api/services/{service_id}", response_model=schemas.ServiceOut)
def update_service(service_id: int, service_in: schemas.ServiceUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only administrators can manage services")
    db_service = db.query(models.Service).filter(models.Service.id == service_id).first()
    if not db_service:
        raise HTTPException(status_code=404, detail="Service not found")
    update_data = service_in.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_service, key, value)
    db.commit()
    db.refresh(db_service)
    return db_service

@app.delete("/api/services/{service_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_service(service_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only administrators can manage services")
    db_service = db.query(models.Service).filter(models.Service.id == service_id).first()
    if not db_service:
        raise HTTPException(status_code=404, detail="Service not found")
    db.delete(db_service)
    db.commit()
    return None

# Blog Endpoints
@app.get("/api/blog", response_model=List[schemas.BlogPostOut])
def get_blog_posts(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(models.BlogPost)
    if category:
        query = query.filter(models.BlogPost.category.ilike(category))
    return query.all()

@app.post("/api/blog", response_model=schemas.BlogPostOut, status_code=status.HTTP_201_CREATED)
def create_blog_post(post_in: schemas.BlogPostCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only administrators can write posts")
    
    db_post = models.BlogPost(**post_in.dict())
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

@app.put("/api/blog/{post_id}", response_model=schemas.BlogPostOut)
def update_blog_post(post_id: int, post_in: schemas.BlogPostUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only administrators can manage posts")
    db_post = db.query(models.BlogPost).filter(models.BlogPost.id == post_id).first()
    if not db_post:
        raise HTTPException(status_code=404, detail="Post not found")
    update_data = post_in.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_post, key, value)
    db.commit()
    db.refresh(db_post)
    return db_post

@app.delete("/api/blog/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_blog_post(post_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only administrators can manage posts")
    db_post = db.query(models.BlogPost).filter(models.BlogPost.id == post_id).first()
    if not db_post:
        raise HTTPException(status_code=404, detail="Post not found")
    db.delete(db_post)
    db.commit()
    return None

# Database Seeding Endpoint (for instant setup)
@app.post("/api/seed", status_code=status.HTTP_200_OK)
def seed_database(db: Session = Depends(get_db)):
    # Clear existing data
    db.query(models.Service).delete()
    db.query(models.BlogPost).delete()
    db.query(models.User).delete()
    
    # 1. Create default admin user (admin@luxesalon.com / luxe2026admin)
    admin_user = models.User(
        email="admin@luxesalon.com",
        hashed_password=get_password_hash("luxe2026admin"),
        full_name="Luxe Salon Admin",
        is_active=True,
        is_admin=True
    )
    db.add(admin_user)
    
    # 2. Add services from mockups
    services = [
        models.Service(
            title="Balayage & Signature Cut",
            category="Hair",
            description="A bespoke hand-painted color technique tailored to your skin tone, paired with our signature layered cut and blowout.",
            duration_min=180,
            price=285.0,
            image_url="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1000"
        ),
        models.Service(
            title="Full Highlight & Tone",
            category="Hair",
            description="Comprehensive foil work for maximum brightness, finished with a custom gloss and styling.",
            duration_min=150,
            price=240.0,
            image_url="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=1000"
        ),
        models.Service(
            title="Silk Press & Hydration",
            category="Hair",
            description="A transformative heat-styling process utilizing nano-keratin technology to impart unmatched silkiness and brilliant shine without chemical relaxers.",
            duration_min=90,
            price=185.0,
            image_url="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000"
        ),
        models.Service(
            title="Artisan Manicure",
            category="Nails",
            description="Detail-oriented nail care featuring e-file cuticle work, structured gel overlay for durability, and precision color application tailored to your skin tone.",
            duration_min=75,
            price=85.0,
            image_url="https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=1000"
        ),
        models.Service(
            title="Luxury Pedicure",
            category="Nails",
            description="Indulgent foot therapy including a organic botanical soak, cuticle shaping, volcanic scrub exfoliation, and a restorative hot stone massage.",
            duration_min=90,
            price=95.0,
            image_url="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=1000"
        ),
        models.Service(
            title="Luminous Facial",
            category="Face",
            description="Our signature dermal infusion treatment utilizing ultrasonic exfoliation and bespoke serum cocktails to instantly plump, brighten, and refine skin texture.",
            duration_min=60,
            price=210.0,
            image_url="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1000"
        ),
        models.Service(
            title="Bespoke Dermal Peel",
            category="Face",
            description="A clinical resurfacing treatment engineered to address hyperpigmentation, fine lines, and texture, tailored carefully to your unique skin type.",
            duration_min=75,
            price=250.0,
            image_url="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1000"
        ),
        models.Service(
            title="Detoxifying Body Wrap",
            category="Body",
            description="An ultra-nourishing full body cocoon featuring volcanic clay, cellular nutrient wraps, and custom moisture infusions for complete detoxification.",
            duration_min=90,
            price=195.0,
            image_url="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000"
        ),
        models.Service(
            title="Swedish Hot Stone Massage",
            category="Body",
            description="Timeless massage technique incorporating warmed basalt stones to melt away deep muscular tension and fully align body and mind.",
            duration_min=75,
            price=175.0,
            image_url="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1000"
        )
    ]
    for s in services:
        db.add(s)
        
    # 3. Add blog entries
    blog_posts = [
        models.BlogPost(
            title="The Science of Glass Skin: A Minimalist Approach",
            category="Skincare",
            snippet="Discover the refined methodology behind achieving a flawless, translucent complexion using fewer, high-efficacy products.",
            content="Achieving a transparent, radiant 'glass skin' complexion isn't about layering dozens of skin products. Instead, it relies on selecting high-performance, bio-compatible ingredients like hyaluronic acid, niacinamide, and gentle polyhydroxy acids (PHAs) that work in perfect synergy. This guide details the exact morning and evening rituals for deep cellular hydration, showing how micro-exfoliation transforms light reflection on the epidermis.",
            image_url="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
            author_name="Marcus Wei (Lead Esthetician)"
        ),
        models.BlogPost(
            title="Cellular Hydration Protocols: The Esthetician's Guide",
            category="Skincare",
            snippet="Deep-dive into molecular layer hydration, dermal barrier resilience, and targeted hyaluronic infusions.",
            content="True dermal hydration begins beneath the stratum corneum. In this expert clinical guide, Marcus Wei, our Lead Esthetician, walks through the exact mechanics of trans-epidermal water loss (TEWL) and maps out high-efficacy protocols using multi-weight hyaluronic acid complexes, skin-identical ceramides, and marine botanicals to lock in cellular moisture at the deepest layers.",
            image_url="https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop",
            author_name="Marcus Wei (Lead Esthetician)"
        ),
        models.BlogPost(
            title="Architectural Cuts: Precision for the Modern Era",
            category="Styling",
            snippet="Explore how clean lines and geometric shapes are redefining luxury hair styling for the upcoming season.",
            content="This season, hair design takes a strong cue from modern structural architecture. Heavy geometric layering, blunt structural bobs, and invisible interior texturizing are designed to allow cuts to holds their precise form even as they grow out over weeks. In this feature, Eleanor Vance details how she adapts structural cuts to individual facial bone structures to customize a premium, maintenance-free look.",
            image_url="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop",
            author_name="Eleanor Vance (Creative Director)"
        ),
        models.BlogPost(
            title="Advanced Balayage Chemistry: Sculpting Light & Shadow",
            category="Styling",
            snippet="Behind the foil: understanding the exact redox chemistry and color geometry that creates natural sun-kissed gradients.",
            content="Modern balayage is not just an artistic sweep of the brush; it is a complex reaction of molecular bonding, oxygen-release dynamics, and precise light geometry. Creative Director Eleanor Vance explores the chemistry of active amino-acid developers and bond-builders that lifts melanin while preserving structural keratin integrity, creating seamless, multi-dimensional gradients that capture and reflect natural light.",
            image_url="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=600&auto=format&fit=crop",
            author_name="Eleanor Vance (Creative Director)"
        ),
        models.BlogPost(
            title="The Structured Gel Overlay Vow: Durability Meets Elegance",
            category="Nails",
            snippet="Say goodbye to chipped tips. Why structured overlays are the gold standard for high-performance nail resilience.",
            content="For decades, standard manicures fell short of protecting natural nails from daily stress. Enter the structured gel overlay: an engineered rubber-base or hard gel fortification that mimics the natural apex curve of the nail. Sophia Laurent, our Lead Nail Artist, details the physics behind stress points, alignment, and e-file cuticle techniques that ensure a flawless, chip-resistant shine for up to four weeks.",
            image_url="https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
            author_name="Sophia Laurent (Lead Nail Artist)"
        ),
        models.BlogPost(
            title="Minimalist Nail Art: Linear Geometry & Negative Space",
            category="Nails",
            snippet="How the luxury nail sector is embracing thin lines, matte finishes, and negative space configurations.",
            content="Elegance is achieved not when there is nothing left to add, but when there is nothing left to take away. Minimalism has taken over the luxury nail sector. By combining ultra-fine linear brushwork, architectural negative space, and curated matte finishes, nail art is elevated from simple paint to a form of modern miniature canvas. Sophia Laurent explains how to execute these clean lines with absolute steady-hand precision.",
            image_url="https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
            author_name="Sophia Laurent (Lead Nail Artist)"
        ),
        models.BlogPost(
            title="Clinical Micro-Needling: Stimulating Dermal Architecture",
            category="Aesthetics",
            snippet="Analyzing the micro-injury response mechanism that stimulates natural collagen synthesis and addresses stubborn scars.",
            content="Micro-needling (Collagen Induction Therapy) is a powerful, science-backed procedure that triggers the body's natural cellular healing cascade. Under the supervision of Dr. Adrian Vance, we use medical-grade, sterile needles to create micro-channels in the dermis. This sparks a release of growth factors, initiating a robust phase of neocollagenesis and elastin production to drastically improve fine lines, hyperpigmentation, and acne scars.",
            image_url="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
            author_name="Dr. Adrian Vance (Aesthetics Director)"
        ),
        models.BlogPost(
            title="The Non-Invasive Sculpting Paradigm: Advanced Facial Lymphatics",
            category="Aesthetics",
            snippet="How clinical lymphatic drainage and high-frequency micro-currents redefine jawlines without surgical interventions.",
            content="Surgical facelifts are no longer the exclusive gateway to refined facial contouring. By combining targeted clinical manual lymphatic drainage with professional high-frequency micro-current treatments, our estheticians can tone facial musculature, clear fluid retention, and stimulate cellular ATP production. The result is an instantly lifted, contoured, and illuminated facial profile.",
            image_url="https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
            author_name="Marcus Wei (Lead Esthetician)"
        ),
        models.BlogPost(
            title="Circadian Dermal Rhythms: Cellular Repair at Night",
            category="Skincare",
            snippet="Understanding how the skin's biological clock governs nighttime cellular repair and hydration absorption.",
            content="Our skin follows a precise circadian rhythm. While daytime is focused on protection against oxidative stress, nighttime triggers a surge in cell division, micro-circulation, and collagen synthesis. Marcus Wei details the ideal molecular chronological repair regimens, using active retinols and copper peptides to maximize this natural nightly restoration window.",
            image_url="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
            author_name="Marcus Wei (Lead Esthetician)"
        ),
        models.BlogPost(
            title="The Architecture of the Blowout: Tension & Thermal Mechanics",
            category="Styling",
            snippet="Discover the physics of structural blowouts—maximizing root volume and cuticle alignment without high heat damage.",
            content="A luxury blowout is a masterclass in thermal manipulation and structural tension. By understanding how hydrogen bonds in the hair temporary break and reform under controlled heat, Eleanor Vance explains how to apply the perfect round-brush tension. This method seals the outer cuticle, locking in incredible light-reflective shine and bounce that lasts for days.",
            image_url="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop",
            author_name="Eleanor Vance (Creative Director)"
        ),
        models.BlogPost(
            title="Autoclave Sterilization: The Clinical Sanctuary Standard",
            category="Nails",
            snippet="Why medical-grade autoclave sterilization is the non-negotiable foundation of luxury nail care.",
            content="At Luxe Salon, hygiene is not just a cleaning checklist—it is a clinical protocol. Lead Nail Artist Sophia Laurent explains why simple chemical sanitizers are insufficient. We utilize medical-grade autoclaves—using high-pressure steam at 121°C to fully eliminate all spores and pathogens. This standard ensures every session is a sterile, worry-free sanctuary.",
            image_url="https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=600&auto=format&fit=crop",
            author_name="Sophia Laurent (Lead Nail Artist)"
        ),
        models.BlogPost(
            title="Advanced LED Phototherapy: Light Spectrums for Dermal Rejuvenation",
            category="Aesthetics",
            snippet="Exploring the scientific mechanics of red, blue, and near-infrared wavelengths on cellular repair.",
            content="Light Emitting Diode (LED) phototherapy uses narrow bands of non-thermal light energy to trigger natural cellular rejuvenation. Under Dr. Adrian Vance, we map out personalized light protocols: 633nm red light to stimulate fibroblasts for collagen production, and 830nm near-infrared light to reduce deep inflammation and speed up healing times.",
            image_url="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
            author_name="Dr. Adrian Vance (Aesthetics Director)"
        )
    ]
    for b in blog_posts:
        db.add(b)
        
    db.commit()
    return {"message": "Database seeded successfully with users, services, and journal articles!"}

# Bookings Endpoints
@app.post("/api/bookings", response_model=schemas.BookingOut, status_code=status.HTTP_201_CREATED)
def create_booking(booking_in: schemas.BookingCreate, db: Session = Depends(get_db)):
    db_booking = models.Booking(**booking_in.dict())
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

@app.get("/api/bookings", response_model=List[schemas.BookingOut])
def get_bookings(db: Session = Depends(get_db)):
    return db.query(models.Booking).all()

