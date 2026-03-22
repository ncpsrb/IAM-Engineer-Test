### Prerequisites
- Docker
- Docker Compose


### 1. Start All Services
```bash
docker-compose up --build
```

### 2. Access the Application
- **Frontend**: http://localhost:5500
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

### 3. Login Credentials
- Username: `admin`
- Password: `admin123`

## Manual Development Setup

### Backend
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
python -m http.server 5500
```

## Docker Services

### Backend Service
- **Port**: 8000

### Frontend Service
- **Port**: 5500 (maps to container port 80)

### Database
- **Type**: SQLite
- **Persistence**: Docker volume (`db_data`)
- **Location**: `/app/test.db` in backend container

## API Endpoints

### Authentication
- `POST /login` - User authentication

### Users (Protected)
- `GET /users` - List all users
- `POST /users` - Create new user
- `GET /users/{id}` - Get specific user
- `DELETE /users/{id}` - Delete user

### External Posts (Protected)
- `GET /external-posts` - Sync external posts
- `GET /external-posts/local` - List stored posts
- `DELETE /external-posts` - Clear all posts