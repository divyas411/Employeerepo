from sqlalchemy.orm import Session
from .models import Employee
 
def get_employees(db: Session):
    return db.query(Employee).all()
 
def create_employee(db: Session, emp):
    db_emp = Employee(**emp.dict())
    db.add(db_emp)
    db.commit()
    db.refresh(db_emp)
    return db_emp

def update_employee(db: Session, emp_id: int, emp_data):
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if emp:
        emp.name = emp_data.name
        emp.email = emp_data.email
        emp.department = emp_data.department
        db.commit()
        db.refresh(emp)
    return emp
 
 
def delete_employee(db: Session, emp_id: int):
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if emp:
        db.delete(emp)
        db.commit()
    return emp
 
 