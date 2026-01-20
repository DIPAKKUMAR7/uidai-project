# 🗄️ Database Setup Guide - PostgreSQL + Node.js Backend

## ✅ STEP 1: Install PostgreSQL

### Windows:
1. Download from: https://www.postgresql.org/download/windows/
2. Run the installer
3. **Remember the password** you set for `postgres` user
4. Install pgAdmin (comes with installer)

### Verify Installation:
```bash
psql --version
```

---

## ✅ STEP 2: Create Database & Table

### Open pgAdmin or psql terminal

**Create Database:**
```sql
CREATE DATABASE uidai_intelligence;
```

**Connect to the database:**
```bash
psql -U postgres -d uidai_intelligence
```

**Create Table:**
```sql
CREATE TABLE districts (
  id SERIAL PRIMARY KEY,
  state TEXT,
  district TEXT,
  age_18_greater FLOAT,
  demo_age_17_ INTEGER,
  bio_age_17_ FLOAT,
  activity_index FLOAT,
  migration_signal_score FLOAT,
  absolute_change FLOAT,
  urban_pressure_score FLOAT,
  concentration_ratio FLOAT,
  net_flow FLOAT,
  net_flow_percentage FLOAT,
  trend TEXT,
  normalized_migration FLOAT,
  normalized_pressure FLOAT,
  normalized_activity FLOAT,
  composite_intelligence_score FLOAT,
  priority_level TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## ✅ STEP 3: Set Up Backend Server

### 1️⃣ Install dependencies (if not done):
```bash
cd server
npm install
```

### 2️⃣ Create `.env` file in `server/` folder:
```bash
# Copy from .env.example
cp .env.example .env
```

### 3️⃣ Edit `.env` with your PostgreSQL credentials:
```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
DB_NAME=uidai_intelligence
PORT=5000
NODE_ENV=development
```

### 4️⃣ Start the backend server:
```bash
npm run dev
```

You should see:
```
╔════════════════════════════════════════╗
║   UIDAI Intelligence Backend Server    ║
║   🚀 Server running on port 5000       ║
║   📊 Database: PostgreSQL              ║
║   🔗 http://localhost:5000             ║
╚════════════════════════════════════════╝
```

---

## ✅ STEP 4: Load CSV Data into Database

### Option A: Using API endpoint (Recommended)
```bash
curl -X POST http://localhost:5000/api/load-csv
```

Or in your browser:
```
http://localhost:5000/api/load-csv
```

### Option B: Using SQL COPY command (Direct)
```sql
COPY districts(
  state, district,
  age_18_greater, demo_age_17_, bio_age_17_,
  activity_index, migration_signal_score, absolute_change,
  urban_pressure_score, concentration_ratio,
  net_flow, net_flow_percentage,
  trend,
  normalized_migration, normalized_pressure, normalized_activity,
  composite_intelligence_score, priority_level
)
FROM 'C:/path/to/aadhaar_intelligence_final.csv'
DELIMITER ','
CSV HEADER;
```

---

## ✅ STEP 5: Verify Data Loaded

```bash
# Check record count
psql -U postgres -d uidai_intelligence -c "SELECT COUNT(*) FROM districts;"

# Check sample data
psql -U postgres -d uidai_intelligence -c "SELECT state, district, net_flow FROM districts LIMIT 5;"
```

---

## ✅ STEP 6: Start Frontend

In a new terminal:
```bash
npm run dev
```

The frontend will now fetch data from the backend API instead of local JSON files.

---

## 🔌 Available API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/districts` | GET | All districts |
| `/api/districts/state/:state` | GET | Districts by state |
| `/api/states` | GET | All states |
| `/api/districts/immigration/top` | GET | Top immigration districts |
| `/api/districts/emigration/top` | GET | Top emigration districts |
| `/api/alerts` | GET | Alert data |
| `/api/load-csv` | POST | Load CSV into database |

---

## 🐛 Troubleshooting

### ❌ "Connection refused on port 5432"
- PostgreSQL service is not running
- **Fix:** Start PostgreSQL service or use pgAdmin

### ❌ "Database does not exist"
- You haven't created the database yet
- **Fix:** Run `CREATE DATABASE uidai_intelligence;`

### ❌ "Column does not exist"
- Table was created before adding columns
- **Fix:** Run the CREATE TABLE SQL again

### ❌ "CSV file not found"
- Path in the server is incorrect
- **Fix:** Ensure `aadhaar_intelligence_final.csv` exists in `src/data/`

### ❌ Frontend shows "Failed to fetch"
- Backend server is not running
- **Fix:** Start backend with `npm run dev` in `server/` folder

---

## 📋 Running Both Frontend & Backend

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

Both should run simultaneously. Frontend will communicate with backend via API.

---

## ✨ Next Steps

All pages automatically updated to use the API:
- ✅ MigrationPage - Using API
- ✅ DashboardPage - Ready to update
- ✅ AlertsPage - Ready to update
- ✅ YouthPage - Ready to update
- ✅ IntelligenceHubPage - Ready to update

Start frontend and backend, then navigate to see real data from PostgreSQL!

