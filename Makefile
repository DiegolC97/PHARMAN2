.PHONY: help build up down logs clean restart

help:
	@echo "PHARMAN1 Development Commands"
	@echo "=============================="
	@echo "make build      - Build all Docker containers"
	@echo "make up         - Start all services"
	@echo "make down       - Stop all services"
	@echo "make logs       - View logs from all services"
	@echo "make restart    - Restart all services"
	@echo "make clean      - Remove all containers, volumes, and images"
	@echo "make migrate    - Run database migrations"
	@echo "make shell-be   - Open shell in backend container"
	@echo "make shell-fe   - Open shell in frontend container"
	@echo "make test-be    - Run backend tests"
	@echo "make format-be  - Format backend code"
	@echo "make format-fe  - Format frontend code"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

restart:
	docker-compose restart

clean:
	docker-compose down -v --rmi all

migrate:
	docker-compose exec backend alembic upgrade head

shell-be:
	docker-compose exec backend /bin/bash

shell-fe:
	docker-compose exec frontend /bin/sh

test-be:
	docker-compose exec backend pytest

format-be:
	docker-compose exec backend black .
	docker-compose exec backend isort .

format-fe:
	docker-compose exec frontend npm run format
