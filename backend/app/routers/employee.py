from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from .. import crud, schemas
 
router = APIRouter(prefix="/employees")
 
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
 
@router.get("/")
def read_all(db: Session = Depends(get_db)):
    return crud.get_employees(db)
 
@router.post("/")
def create(emp: schemas.EmployeeCreate, db: Session = Depends(get_db)):
    return crud.create_employee(db, emp)

# UPDATE
@router.put("/{emp_id}")
def update(emp_id: int, emp: schemas.EmployeeCreate, db: Session = Depends(get_db)):
    return crud.update_employee(db, emp_id, emp)
 
 
# DELETE
@router.delete("/{emp_id}")
def delete(emp_id: int, db: Session = Depends(get_db)):
    return crud.delete_employee(db, emp_id)
 