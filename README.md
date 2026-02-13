# 🧠 Invisible Friction Lab - Cognitive Waste Analyzer

A web platform that measures the hidden mental cost of digital experiences by analyzing cognitive waste in website UX.

## 🎯 Features

- **Single Website Analysis**: Paste any URL and get a comprehensive cognitive waste report
- **Side-by-Side Comparison**: Compare two websites to see which is more cognitively optimized
- **Cognitive Waste Score**: 0-100 scale measuring mental effort required
- **Visual Heatmaps**: See friction zones overlaid on website screenshots
- **Actionable Insights**: Get specific recommendations to reduce cognitive load
- **Beautiful UI**: Modern glassmorphism design with smooth animations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install all dependencies (root, frontend, and backend)
npm run install:all
```

### Development

```bash
# Run both frontend and backend concurrently
npm run dev
```

This will start:
- Frontend on `http://localhost:3000`
- Backend API on `http://localhost:5000`

### Manual Start

If you prefer to run them separately:

```bash
# Terminal 1 - Frontend
cd frontend
npm run dev

# Terminal 2 - Backend
cd backend
npm run dev
```

## 📁 Project Structure

```
cognitive-waste/
├── frontend/          # React + Vite + TailwindCSS
│   ├── src/
│   │   ├── pages/    # Landing, Analyzer, Comparison, Report
│   │   └── components/ # ScoreGauge, BreakdownPanel, Heatmap
│   └── package.json
├── backend/           # Node.js + Express + Playwright
│   ├── server.js      # API server
│   ├── analyzer.js    # Cognitive waste analysis engine
│   └── package.json
└── package.json       # Root package with scripts
```

## 🧪 How It Works

### Cognitive Waste Analysis

The platform analyzes websites using Playwright to:

1. **Scrape Website Structure**: Extract DOM elements, navigation, and layout
2. **Measure Cognitive Signals**:
   - Click Complexity: Number of actions needed
   - Visual Overload: Content density and clutter
   - Choice Fatigue: Too many options
   - Navigation Confusion: Poor structure
   - Inconsistency: Layout shifts and pattern changes
3. **Calculate Score**: Weighted formula combining all factors
4. **Generate Insights**: Actionable recommendations

### Scoring Formula

```
Cognitive Waste Score = 
  0.25 × Click Complexity +
  0.20 × Visual Overload +
  0.20 × Choice Fatigue +
  0.20 × Navigation Confusion +
  0.15 × Inconsistency
```

## 🎨 Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **React Router** - Navigation
- **Axios** - API calls

### Backend
- **Node.js** - Runtime
- **Express** - API server
- **Playwright** - Web scraping
- **CORS** - Cross-origin support

## 📊 Example Usage

1. **Analyze a Website**:
   - Go to `/analyze`
   - Enter URL (e.g., `amazon.com`)
   - Get cognitive waste score and breakdown

2. **Compare Websites**:
   - Go to `/compare`
   - Enter two URLs
   - See side-by-side comparison with winner

3. **View Demo Report**:
   - Click "View Demo Report" on landing page
   - See example analysis visualization

## 🔧 Configuration

### Backend Port

Set `PORT` environment variable or defaults to `5000`:

```bash
PORT=5000 npm run dev:backend
```

### Frontend Port

Configured in `frontend/vite.config.js` (default: `3000`)

## 🚢 Deployment

### Frontend (Vercel)

```bash
cd frontend
vercel deploy
```

### Backend (Render/Fly.io)

1. Set up Node.js service
2. Install Playwright browsers: `npx playwright install chromium`
3. Set environment variables if needed

## 📝 Notes

- First analysis may take longer as Playwright downloads Chromium
- Screenshots are base64 encoded and stored in memory
- For production, consider using a database for report storage
- Rate limiting recommended for public APIs

## 🎯 Future Enhancements

- [ ] Database integration for report storage
- [ ] User accounts and report history
- [ ] Export reports as PDF
- [ ] API rate limiting
- [ ] More sophisticated inconsistency detection
- [ ] A/B testing recommendations
- [ ] Performance metrics integration

## 📄 License

MIT
