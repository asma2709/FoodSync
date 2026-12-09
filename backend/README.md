# FoodSync Backend (FastAPI)

Phase 2 backend foundation for **FoodSync**, built with FastAPI and PyMongo's async API (`AsyncMongoClient`).

## Project Structure

```text
backend/
├── app/
│   ├── core/
│   │   ├── config.py        # Pydantic Settings environment configuration
│   │   └── security.py      # Password hashing & JWT helper utilities
│   ├── database/
│   │   └── connection.py    # Async MongoDB client lifecycle & health check
│   ├── models/              # Database models (upcoming)
│   ├── schemas/             # Pydantic schemas (upcoming)
│   ├── routers/             # API routers (includes /api/health)
│   ├── services/            # Business logic services (upcoming)
│   ├── utils/               # Shared utilities (upcoming)
│   └── main.py              # FastAPI app, CORS, lifespan, error handlers
├── .env.example             # Environment variable template
├── .gitignore
├── requirements.txt
└── README.md
```

## 1. Python Virtual Environment Setup (Windows PowerShell)

From the `backend` directory:

```powershell
cd D:\FoodSync\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks script execution, you can either allow local scripts for the current session:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

Or invoke the virtual environment Python directly via `.\.venv\Scripts\python.exe`.

## 2. Dependency Installation

With the virtual environment active (or using `.\.venv\Scripts\python.exe`):

```powershell
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

## 3. Environment Configuration

Copy `.env.example` to `.env` and fill in your values:

```powershell
Copy-Item .env.example .env
```

Generate a strong `JWT_SECRET_KEY`:

```powershell
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Update `.env`:

- `MONGODB_URL`: MongoDB connection string
- `DATABASE_NAME`: Database name (default: `foodsync`)
- `JWT_SECRET_KEY`: Your generated secret key
- `JWT_ALGORITHM`: Signing algorithm (default: `HS256`)
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Token lifetime in minutes (default: `30`)
- `FRONTEND_URL`: Vite frontend origin for CORS (default: `http://localhost:5173`)

> **Note:** Never commit `.env` to version control.

## 4. MongoDB Connection Setup

The backend uses `pymongo.AsyncMongoClient` configured in `app/database/connection.py`.

Choose one of the following options:

1. **Local MongoDB**:
   - Install and start MongoDB Community Server locally on port `27017`.
   - Set `MONGODB_URL=mongodb://localhost:27017` in `.env`.
2. **MongoDB Atlas (Cloud)**:
   - Create a cluster in MongoDB Atlas and whitelist your IP address.
   - Copy the connection string into `MONGODB_URL` in `.env`:
     `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority`

If MongoDB is not running when the server starts, the API still boots and `/api/health` reports `"database": "disconnected"`.

## 5. Starting the Backend

From `D:\FoodSync\backend`:

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Once running:

- Root endpoint: `http://localhost:8000/`
- Health check: `http://localhost:8000/api/health`
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 6. Production Deployment (Render)

1. **Create a New Web Service** in Render connected to your Git repository.
2. **Service Settings**:
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`
   - **Build Command**:
     ```bash
     pip install --upgrade pip && pip install -r requirements.txt
     ```
   - **Start Command**:
     ```bash
     uvicorn app.main:app --host 0.0.0.0 --port $PORT
     ```
   - **Health Check Path**: `/api/health`
3. **Environment Variables** (set in Render Dashboard -> **Environment**):
   - `MONGODB_URL`: Your MongoDB Atlas `mongodb+srv://...` connection string
   - `DATABASE_NAME`: `FoodSync`
   - `JWT_SECRET_KEY`: A strong random secret (e.g., generated via `python -c "import secrets; print(secrets.token_urlsafe(32))"`)
   - `JWT_ALGORITHM`: `HS256`
   - `ACCESS_TOKEN_EXPIRE_MINUTES`: `30`
   - `FRONTEND_URL`: `http://localhost:5173,https://foodsync-seven.vercel.app`
4. **MongoDB Atlas Network Access**:
   - Ensure your Render service's outbound IP addresses (or `0.0.0.0/0` if using dynamic Render IPs with strong Atlas credentials) are allowed under **Network Access** in MongoDB Atlas.
