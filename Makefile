.PHONY: help dev build lint typecheck check docker-build up down restart logs status shell

help:
	@echo "AI Signal Frontend"
	@echo "  make dev          Start Next.js dev server"
	@echo "  make build        Build production bundle"
	@echo "  make lint         Run ESLint"
	@echo "  make typecheck    Run TypeScript check"
	@echo "  make check        Run lint, typecheck, and build"
	@echo "  make docker-build Build Docker image"
	@echo "  make up           Start Docker compose service if compose exists"
	@echo "  make down         Stop Docker compose service if compose exists"

dev:
	npm run dev

build:
	npm run build

lint:
	npm run lint

typecheck:
	npm run typecheck

check: lint typecheck build

docker-build:
	docker build -t ai-signal-fe .

up:
	docker compose up --build

down:
	docker compose down

restart: down up

logs:
	docker compose logs -f

status:
	docker compose ps

shell:
	docker compose run --rm web sh

