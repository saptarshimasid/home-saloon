#!/bin/bash

# Luxe Salon - Full-Stack Local Launcher

echo -e "\033[1;33m"
echo "  _     _      __   __  _____   _____    _     _      __   __  "
echo " | |   | |     \ \ / / |  ___| |  ___|  | |   | |     \ \ / /  "
echo " | |   | |      \ V /  | |__   | |__    | |   | |      \ V /   "
echo " | |   | |       > <   |  __|  |  __|   | |   | |       > <    "
echo " | |___| |___   / . \  | |___  | |___   | |___| |___   / . \   "
echo " |_____|_____| /_/ \_\ |_____| |_____|  |_____|_____| /_/ \_\  "
echo -e "\033[0m"
echo -e "\033[1;36mInitializing Luxe Salon Dev Environment...\033[0m"

# Get current script path
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Start the Backend Server
echo -e "\n\033[1;32m[1/3] Launching FastAPI Backend Server...\033[0m"
cd "$DIR/backend"
source venv/bin/activate
# Start Uvicorn in the background
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload &
BACKEND_PID=$!

# Wait for backend to spin up
sleep 3

# Seed the Database automatically
echo -e "\n\033[1;32m[2/3] Seeding SQLite database with luxury mock data...\033[0m"
curl -X POST http://127.0.0.1:8000/api/seed -H "accept: application/json"
echo -e "\n\033[1;32mDatabase fully prepared.\033[0m"

# Start Frontend Server
echo -e "\n\033[1;32m[3/3] Launching Next.js Frontend Server...\033[0m"
cd "$DIR/frontend"
npm run dev &
FRONTEND_PID=$!

# Handle shutdown elegantly
cleanup() {
    echo -e "\n\033[1;31mStopping Luxe Salon Dev Environment...\033[0m"
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo -e "\033[1;32mShutdown complete.\033[0m"
    exit 0
}

trap cleanup SIGINT SIGTERM

echo -e "\n\033[1;35m===================================================\033[0m"
echo -e "\033[1;32m  Luxe Salon is running live! \033[0m"
echo -e "  - \033[1;36mFrontend UI\033[0m: http://localhost:3000"
echo -e "  - \033[1;36mBackend API Documentation\033[0m: http://127.0.0.1:8000/docs"
echo -e "\033[1;35m===================================================\033[0m"
echo "Press Ctrl+C to terminate both servers..."

# Keep script running to handle trap
wait
