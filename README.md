# PHARMAN1

A modern full-stack pharmaceutical management application built with Next.js, FastAPI, PostgreSQL, Docker, and Tailwind CSS.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Python 3.11, FastAPI
- **Database**: PostgreSQL 15
- **Containerization**: Docker & Docker Compose
- **Code Quality**: ESLint, Prettier, Black, isort

## Project Structure

```
.
├── frontend/           # Next.js application
│   ├── app/           # Next.js app directory
│   ├── components/    # React components
│   ├── lib/           # Utility functions and configurations
│   └── public/        # Static assets
├── backend/           # FastAPI application
│   ├── app/          # Application code
│   │   ├── api/      # API routes
│   │   ├── core/     # Core configurations
│   │   ├── models/   # Database models
│   │   └── schemas/  # Pydantic schemas
│   └── tests/        # Backend tests
├── docker/           # Docker configurations
└── docker-compose.yml
```

## Prerequisites

- Docker Desktop (with Docker Compose)
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

## Quick Start

### Using Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd PHARMAN1
```

2. Create environment files:
```bash
cp .env.example .env
```

3. Start all services:
```bash
docker-compose up --build
```

4. Access the applications:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

### Local Development

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

#### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Environment Variables

Copy `.env.example` to `.env` and update the values:

- `DATABASE_URL`: PostgreSQL connection string
- `NEXT_PUBLIC_API_URL`: Backend API URL
- `SECRET_KEY`: Application secret key
- `POSTGRES_USER`: Database user
- `POSTGRES_PASSWORD`: Database password
- `POSTGRES_DB`: Database name

## Development Commands

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Backend

- `uvicorn app.main:app --reload` - Start development server
- `black .` - Format code with Black
- `isort .` - Sort imports
- `pytest` - Run tests

## Docker Commands

```bash
# Build and start all services
docker-compose up --build

# Start services in detached mode
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild a specific service
docker-compose up --build <service-name>
```

## Database Migrations

```bash
# Generate migration
docker-compose exec backend alembic revision --autogenerate -m "migration message"

# Apply migrations
docker-compose exec backend alembic upgrade head

# Rollback migration
docker-compose exec backend alembic downgrade -1
```

## API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Contributing

1. Create a feature branch
2. Make your changes
3. Run linting and tests
4. Submit a pull request

## License

MIT
