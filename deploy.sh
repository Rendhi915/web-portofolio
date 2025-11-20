#!/bin/bash

# Deployment script untuk VM Azure
# Usage: ./deploy.sh

set -e

echo "🚀 Starting deployment..."

# Update code dari git (jika sudah clone di VM)
echo "📦 Pulling latest code..."
git pull origin main

# Install dependencies
echo "📚 Installing dependencies..."
npm ci --production=false

# Build Next.js
echo "🔨 Building Next.js production..."
npm run build

# Restart PM2
echo "♻️  Restarting PM2..."
pm2 restart ecosystem.config.js
pm2 save

echo "✅ Deployment completed successfully!"
echo "🌐 Website running at http://20.196.129.29"
