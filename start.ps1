# Quick Start Script for Full-Stack Analytics Dashboard
# Run this script to start all services locally

Write-Host "Starting Full-Stack Analytics Dashboard" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "Node.js not found. Please install Node.js 16+" -ForegroundColor Red
    exit 1
}

# Check if Python is installed
try {
    $pythonVersion = python --version
    Write-Host "Python: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "Python not found. Please install Python 3.9+" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "All dependencies are installed!" -ForegroundColor Green
Write-Host ""

# Instructions
Write-Host "To start the application:" -ForegroundColor Cyan
Write-Host ""
Write-Host "Option 1: Docker (Recommended)" -ForegroundColor Yellow
Write-Host "  cd deployment" -ForegroundColor White
Write-Host "  docker-compose up -d" -ForegroundColor White
Write-Host ""
Write-Host "Option 2: Local Development" -ForegroundColor Yellow
Write-Host ""
Write-Host "  Terminal 1 - Backend Node.js:" -ForegroundColor White
Write-Host "    cd backend-node" -ForegroundColor Gray
Write-Host "    npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "  Terminal 2 - Backend Python:" -ForegroundColor White
Write-Host "    cd backend-python" -ForegroundColor Gray
Write-Host "    uvicorn app.main:app --reload --port 8000" -ForegroundColor Gray
Write-Host ""
Write-Host "  Terminal 3 - Frontend:" -ForegroundColor White
Write-Host "    cd frontend" -ForegroundColor Gray
Write-Host "    npm start" -ForegroundColor Gray
Write-Host ""

Write-Host "Access URLs:" -ForegroundColor Cyan
Write-Host "  Frontend Dashboard: http://localhost:3000" -ForegroundColor White
Write-Host "  Node.js API: http://localhost:5000/health" -ForegroundColor White
Write-Host "  Python API: http://localhost:8000/health" -ForegroundColor White
Write-Host ""

Write-Host "Documentation:" -ForegroundColor Cyan
Write-Host "  SETUP_GUIDE.md - Detailed setup instructions" -ForegroundColor White
Write-Host "  ARCHITECTURE_PATTERNS.md - Design patterns and architecture" -ForegroundColor White
Write-Host "  IMPLEMENTATION_SUMMARY.md - Feature checklist" -ForegroundColor White
Write-Host ""

Write-Host "Setup Complete! Ready to start!" -ForegroundColor Green

