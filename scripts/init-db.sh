#!/bin/bash
set -e

# Wait for PostgreSQL to be ready
echo "Waiting for postgres..."
until pg_isready -h db -p 5432 -U "$POSTGRES_USER"; do
  sleep 2
done
echo "PostgreSQL started"

# Run migrations and seed
cd /app
npx prisma migrate deploy
npx prisma db seed
