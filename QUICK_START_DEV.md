# Quick Start Guide - Running Frontend + Backend Together

## Single Command to Start Everything

Run both the Vite dev server (frontend) and JSON Server (backend) with one command:

```bash
npm run dev:all
```

This will automatically start:
- **Frontend** (Vite): http://localhost:5175/ (or next available port)
- **JSON Server** (Backend): http://localhost:5000/

## What `npm run dev:all` Does

The `dev:all` script uses `concurrently` to run two commands in parallel:
1. `npm run server` — Starts JSON Server on port 5000 with `db.json` data
2. `npm run dev` — Starts Vite dev server for the React frontend

## Individual Commands (if you need to run them separately)

### Start JSON Server only:
```bash
npm run server
```
- Runs on: http://localhost:5000/
- Endpoints: `/users`, `/products`, `/orders`

### Start Frontend only:
```bash
npm run dev
```
- Runs on: http://localhost:5175/ (or next available port)
- Requires JSON Server running on port 5000

### Start old Express server (if needed):
```bash
npm run server:old
```
- Runs on: http://localhost:3001/

## Stopping the Servers

When running with `npm run dev:all`:
- Press **Ctrl+C** in the terminal to stop both servers at once

## Testing the APIs

Once servers are running, test the endpoints:

### In your browser:
- http://localhost:5000/users
- http://localhost:5000/products
- http://localhost:5000/orders

### Using PowerShell:
```powershell
Invoke-RestMethod http://localhost:5000/products
Invoke-RestMethod http://localhost:5000/users
Invoke-RestMethod http://localhost:5000/orders
```

## Frontend Features

Once both servers are running, the frontend will:
- ✅ Load products from JSON Server (`GET /products`)
- ✅ Handle login via users endpoint (`GET /users`)
- ✅ Create orders when you checkout (`POST /orders`)
- ✅ Apply discount codes with validation

## Port Conflicts

If Vite ports are in use:
- Vite will auto-select the next available port (5173 → 5174 → 5175, etc.)
- Check the terminal output to see which port Vite is using

If port 5000 (JSON Server) is in use:
```powershell
# Kill process using port 5000
Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue | 
  Select-Object -ExpandProperty OwningProcess | 
  ForEach-Object { Stop-Process -Id $_ -Force }
```

## Troubleshooting

### "npm run dev:all not found"
- Make sure `concurrently` is installed: `npm install -D concurrently`

### "Cannot connect to JSON Server"
- Verify port 5000 is not blocked
- Check JSON Server terminal for errors

### Frontend still shows demo data
- Verify JSON Server is running and accessible at http://localhost:5000/products
- Check browser console (F12) for fetch errors
