#!/bin/bash
echo ""
echo "============================================="
echo "  Mini CRM — Setup Script (Mac/Linux)"
echo "============================================="
echo ""

echo "[1/4] Installing backend dependencies..."
cd backend && npm install
if [ $? -ne 0 ]; then echo "ERROR: Backend install failed"; exit 1; fi

echo ""
echo "[2/4] Creating .env from example..."
if [ ! -f .env ]; then
  cp .env.example .env
  echo ".env created! Edit it if needed."
else
  echo ".env already exists, skipping."
fi

echo ""
echo "[3/4] Installing frontend dependencies..."
cd ../frontend && npm install
if [ $? -ne 0 ]; then echo "ERROR: Frontend install failed"; exit 1; fi

echo ""
echo "[4/4] Setup complete!"
echo ""
echo "============================================="
echo " HOW TO RUN:"
echo " 1. Start MongoDB (or use Atlas URI in .env)"
echo " 2. Terminal 1: cd backend && npm run dev"
echo " 3. Terminal 2: cd frontend && npm run dev"
echo " 4. Browser: http://localhost:5173"
echo " 5. Login: admin@crm.com / admin123"
echo "============================================="
