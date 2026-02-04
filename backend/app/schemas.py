from pydantic import BaseModel
 
class EmployeeBase(BaseModel):
    name: str
    email: str
    department: str
 
class EmployeeCreate(EmployeeBase):
    pass
 
class EmployeeOut(EmployeeBase):
    id: int
 
    class Config:
        from_attributes = True
 