#!/usr/bin/env bash
set -e

echo "🚀 Scaffolding Luxury Light Co...."

# Copy example env
cp .env.local.example .env.local || true

# Install deps
npm install

echo "🎉 Done! Run 'npm run dev' to start the server."
