from fastapi import FastAPI
from .database import Base, engine
from .routers import employee
from fastapi.middleware.cors import CORSMiddleware
 
Base.metadata.create_all(bind=engine)
 
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
 
app.include_router(employee.router)
 
@app.get("/")
def root():
    return {"message": "Employee API running 🚀"}
 