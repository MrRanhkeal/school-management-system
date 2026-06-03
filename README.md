# School Management System

Full-stack app — React (frontend) + Node.js/Express (backend) + MySQL (database).

## Quick start

### 1. Clone & install
```bash
git clone <repo>
cd school-management
npm run install:all
```

### 2. Configure environment
```bash
cp backend/.env.example backend/.env
# Edit DB_PASSWORD and JWT_SECRET
```

### 3. Run MySQL & migrate schema
```bash
# With Docker:
docker-compose up mysql -d

# Run migrations:
cd backend && npm run db:migrate
```

### 4. Start dev servers
```bash
# From root (runs both):
npm run dev

# Or individually:
cd backend  && npm start   # http://localhost:5001
cd frontend && npm start   # http://localhost:5173
```
### 5. Test
## Register
```bash
{
    "name" : "ranh", 
    "email" : "kealranh@gmail.com", 
    "password" : "123456", 
    "role" : "teacher"
}
```

## Demo login
```bash
{
    "email" : "kealranh@gmail.com",
    "password" : "123456"
}
```

## student demo included with you JWT token_key
```bash
{
    "name": "ranh",
    "email": "kealranh@gmail.com",
    "password": "ranh@1234",
    "student_id": "STU001", 
    "class_id": "",
    "dob": "2002-02-11",
    "gender": "male",
    "phone": "012345678",
    "address": "Phnom Penh, Cambodia",
    "parent_name": "Mr. Ranh",
    "parent_phone": "098765432",
    "enroll_date": "2026-06-01",
    "status": "active"
}
```

## API endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/auth/register | — | Register user |
| POST | /api/auth/login | — | Login |
| GET | /api/auth/me | ✅ | Current user |
| GET | /api/students | ✅ | List students |
| POST | /api/students | admin | Create student |
| PUT | /api/students/:id | admin | Update student |
| DELETE | /api/students/:id | admin | Deactivate student |
| GET | /api/attendance | ✅ | Get attendance |
| POST | /api/attendance | teacher/admin | Mark attendance |
| GET | /api/attendance/summary/:id | ✅ | Student summary |
| GET | /api/grades | ✅ | List grades |
| POST | /api/grades | teacher/admin | Add grade |
| GET | /api/grades/report/:id | ✅ | Student report |


## Login
![alt text](image.png)



## Dashboard
![alt text](image-1.png)