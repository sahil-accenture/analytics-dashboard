# 🚀 Quick Setup Guide - Full-Stack Analytics Dashboard

## Prerequisites

- ✅ Node.js 16+ installed
- ✅ Python 3.9+ installed
- ✅ Docker & Docker Compose installed (for containerized deployment)
- ✅ PostgreSQL 14+ (if running locally without Docker)
- ✅ Git installed

## Option 1: Docker Deployment (Recommended for Quick Start)

### Step 1: Navigate to Project
```powershell
cd c:\Users\sahil.s.kumar\Downloads\full-stack-project\dashboard-analytics-app\full-stack-analytics-dashboard
```

### Step 2: Start All Services with Docker
```powershell
cd deployment
docker-compose up -d
```

### Step 3: Check Service Status
```powershell
docker-compose ps
```

### Step 4: View Logs
```powershell
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend-node
docker-compose logs -f backend-python
docker-compose logs -f frontend
```

### Step 5: Access Applications
- **Frontend Dashboard**: http://localhost:3000
- **Node.js API**: http://localhost:5000/health
- **Python API**: http://localhost:8000/health
- **RabbitMQ Management**: http://localhost:15672 (user: `analytics`, pass: `analytics_password`)

### Step 6: Stop Services
```powershell
docker-compose down

# With volumes removal
docker-compose down -v
```

---

## Option 2: Local Development Setup

### Step 1: Install Frontend Dependencies
```powershell
cd c:\Users\sahil.s.kumar\Downloads\full-stack-project\dashboard-analytics-app\full-stack-analytics-dashboard\frontend
npm install
```

### Step 2: Install Backend Node.js Dependencies
```powershell
cd ..\backend-node
npm install
```

### Step 3: Install Backend Python Dependencies
```powershell
cd ..\backend-python
pip install -r requirements.txt
```

### Step 4: Setup Database (If not using Docker)
```powershell
# Create PostgreSQL database
psql -U postgres
CREATE DATABASE analytics_db;
CREATE USER analytics_user WITH PASSWORD 'analytics_password';
GRANT ALL PRIVILEGES ON DATABASE analytics_db TO analytics_user;
\q

# Run migrations
psql -U analytics_user -d analytics_db -f ..\database\migrations\init.sql
```

### Step 5: Create Environment Files

#### Backend Node.js (.env)
Create `backend-node\.env`:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://analytics_user:analytics_password@localhost:5432/analytics_db
REDIS_URL=redis://localhost:6379
RABBITMQ_URL=amqp://analytics:analytics_password@localhost:5672
PYTHON_SERVICE_URL=http://localhost:8000
```

#### Backend Python (.env)
Create `backend-python\.env`:
```env
DATABASE_URL=postgresql://analytics_user:analytics_password@localhost:5432/analytics_db
REDIS_URL=redis://localhost:6379
RABBITMQ_URL=amqp://analytics:analytics_password@localhost:5672
```

#### Frontend (.env)
Create `frontend\.env`:
```env
REACT_APP_API_URL=http://localhost:5000
```

### Step 6: Start Services

#### Terminal 1: Start Redis (if not using Docker)
```powershell
redis-server
```

#### Terminal 2: Start RabbitMQ (if not using Docker)
```powershell
rabbitmq-server
```

#### Terminal 3: Start Backend Node.js
```powershell
cd backend-node
npm run dev
```

#### Terminal 4: Start Backend Python
```powershell
cd backend-python
uvicorn app.main:app --reload --port 8000
```

#### Terminal 5: Start Frontend
```powershell
cd frontend
npm start
```

### Step 7: Access Application
Open browser: http://localhost:3000

---

## 🧪 Testing the Setup

### 1. Test Backend Node.js Health
```powershell
curl http://localhost:5000/health
# Expected: {"status":"OK","service":"Node.js API Gateway"}
```

### 2. Test Backend Python Health
```powershell
curl http://localhost:8000/health
# Expected: {"status":"OK","service":"Python Analytics Service"}
```

### 3. Test Get KPIs
```powershell
curl http://localhost:5000/api/dashboard/kpis
```

### 4. Test Get Analytics
```powershell
curl "http://localhost:5000/api/dashboard/analytics?dateRange=last_7_days"
```

### 5. Test Data Ingestion
```powershell
curl -X POST http://localhost:5000/api/dashboard/ingest `
  -H "Content-Type: application/json" `
  -d '{\"data\":{\"event\":\"page_view\",\"value\":100}}'
```

### 6. Test Python Analytics
```powershell
curl -X POST http://localhost:8000/api/analytics/compute `
  -H "Content-Type: application/json" `
  -d '{\"type\":\"trend\",\"data\":[{\"value\":10},{\"value\":15},{\"value\":20}]}'
```

---

## 📦 Build for Production

### Frontend Build
```powershell
cd frontend
npm run build

# Output in: frontend\build
```

### Backend Node.js Build
```powershell
cd backend-node
npm run build

# Output in: backend-node\dist
```

### Docker Production Build
```powershell
cd deployment

# Build all images
docker-compose build

# Start in production mode
docker-compose up -d
```

---

## 🔧 Troubleshooting

### Issue: Port Already in Use

**Solution for Windows PowerShell:**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Issue: Database Connection Failed

**Check:**
1. PostgreSQL is running
2. Credentials are correct in .env
3. Database exists: `psql -U postgres -l`

**Solution:**
```powershell
# Restart PostgreSQL service
net stop postgresql-x64-14
net start postgresql-x64-14
```

### Issue: Redis Connection Failed

**Check:**
```powershell
redis-cli ping
# Expected: PONG
```

**Solution:**
```powershell
# Install Redis for Windows (using Chocolatey)
choco install redis-64

# Or use Docker
docker run -d -p 6379:6379 redis:7-alpine
```

### Issue: RabbitMQ Connection Failed

**Solution:**
```powershell
# Use Docker
docker run -d -p 5672:5672 -p 15672:15672 `
  -e RABBITMQ_DEFAULT_USER=analytics `
  -e RABBITMQ_DEFAULT_PASS=analytics_password `
  rabbitmq:3-management-alpine
```

### Issue: npm install fails

**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstall
npm install
```

### Issue: Python dependencies fail

**Solution:**
```powershell
# Upgrade pip
python -m pip install --upgrade pip

# Install with verbose output
pip install -r requirements.txt -v

# If specific package fails, install individually
pip install fastapi
pip install uvicorn
# ... etc
```

---

## 📊 Verify Installation

### Run All Health Checks
```powershell
# Create a test script: test-health.ps1
$services = @{
    "Frontend" = "http://localhost:3000"
    "Node.js API" = "http://localhost:5000/health"
    "Python API" = "http://localhost:8000/health"
}

foreach ($service in $services.GetEnumerator()) {
    try {
        $response = Invoke-WebRequest -Uri $service.Value -UseBasicParsing
        Write-Host "✅ $($service.Key): $($response.StatusCode)" -ForegroundColor Green
    } catch {
        Write-Host "❌ $($service.Key): Failed" -ForegroundColor Red
    }
}
```

Run the script:
```powershell
.\test-health.ps1
```

---

## 🎯 Next Steps After Setup

1. **Explore the Dashboard**
   - Navigate to http://localhost:3000
   - View KPIs
   - Interact with charts
   - Test filters

2. **Test API Endpoints**
   - Use Postman or curl to test all endpoints
   - Try different date ranges
   - Test data ingestion

3. **Check Logs**
   - Monitor application logs for errors
   - Check database queries
   - Verify event emissions

4. **Customize**
   - Replace mock data with real data
   - Add authentication
   - Implement additional analytics

5. **Deploy to Production**
   - Use Docker Compose for staging
   - Deploy to AWS/Azure/GCP
   - Set up CI/CD pipeline

---

## 📚 Additional Resources

- **API Documentation**: See `README.md` in each backend folder
- **Frontend Guide**: See `frontend/README.md`
- **Deployment Guide**: See `deployment/README.md`
- **Database Schema**: See `database/README.md`
- **Architecture**: See `ARCHITECTURE_PATTERNS.md`

---

## 🆘 Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review logs: `docker-compose logs -f` or application logs
3. Verify all prerequisites are installed
4. Check port availability
5. Ensure all environment variables are set correctly

---

## ✅ Setup Complete Checklist

- [ ] All dependencies installed
- [ ] Environment files created
- [ ] Database setup complete
- [ ] Redis running
- [ ] RabbitMQ running
- [ ] Backend Node.js running
- [ ] Backend Python running
- [ ] Frontend running
- [ ] All health checks passing
- [ ] Can access dashboard at http://localhost:3000
- [ ] Can see data in charts
- [ ] Filters working
- [ ] API endpoints responding

**Congratulations! Your Full-Stack Analytics Dashboard is ready! 🎉**
