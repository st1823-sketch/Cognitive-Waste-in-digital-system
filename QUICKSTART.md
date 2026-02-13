# 🚀 Quick Start Guide

## Installation

1. **Install all dependencies**:
   ```bash
   npm run install:all
   ```

   This installs dependencies for:
   - Root project (concurrently for running both servers)
   - Frontend (React, TailwindCSS, etc.)
   - Backend (Express, Playwright, etc.)

2. **Install Playwright browsers** (required for web scraping):
   ```bash
   cd backend
   npx playwright install chromium
   cd ..
   ```

## Running the Application

### Option 1: Run Both Servers Together (Recommended)

```bash
npm run dev
```

This starts:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Option 2: Run Separately

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```

## First Time Setup Notes

- **Playwright**: On first run, Playwright will download Chromium (~170MB). This is automatic but may take a few minutes.
- **Demo Report**: You can view a demo report immediately at `/report/demo` without running the backend.
- **API Connection**: Make sure the backend is running before analyzing real websites.

## Testing the Application

1. **View Demo Report**:
   - Navigate to http://localhost:3000
   - Click "View Demo Report"
   - See example visualizations

2. **Analyze a Website**:
   - Click "Analyze a Website"
   - Enter a URL (e.g., `google.com`)
   - Wait for analysis (may take 10-30 seconds)

3. **Compare Websites**:
   - Click "Compare Two Websites"
   - Enter two URLs
   - See side-by-side comparison

## Troubleshooting

### Port Already in Use
- Frontend port 3000: Change in `frontend/vite.config.js`
- Backend port 5000: Set `PORT` environment variable

### Playwright Issues
- Ensure Chromium is installed: `npx playwright install chromium`
- Check Node.js version (requires 18+)

### CORS Errors
- Make sure backend is running on port 5000
- Check that frontend proxy is configured in `vite.config.js`

## Production Build

```bash
# Build frontend
cd frontend
npm run build

# Start backend
cd ../backend
npm start
```

The built frontend will be in `frontend/dist/` - serve with any static file server.
