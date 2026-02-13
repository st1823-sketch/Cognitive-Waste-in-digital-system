import express from 'express'
import cors from 'cors'
import { analyzeWebsite, compareWebsites } from './analyzer.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Store reports in memory (in production, use a database)
const reports = new Map()

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Analyze single website
app.post('/api/analyze', async (req, res) => {
  try {
    const { url } = req.body

    if (!url) {
      return res.status(400).json({ error: 'URL is required' })
    }

    console.log(`Analyzing website: ${url}`)
    const analysis = await analyzeWebsite(url)

    // Generate unique ID
    const id = `report_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    reports.set(id, { ...analysis, url, id })

    res.json({ id, ...analysis })
  } catch (error) {
    console.error('Analysis error:', error)
    res.status(500).json({ error: error.message || 'Failed to analyze website' })
  }
})

// Compare two websites
app.post('/api/compare', async (req, res) => {
  try {
    const { urlA, urlB } = req.body

    if (!urlA || !urlB) {
      return res.status(400).json({ error: 'Both URLs are required' })
    }

    console.log(`Comparing websites: ${urlA} vs ${urlB}`)
    const comparison = await compareWebsites(urlA, urlB)

    res.json(comparison)
  } catch (error) {
    console.error('Comparison error:', error)
    res.status(500).json({ error: error.message || 'Failed to compare websites' })
  }
})

// Get report by ID
app.get('/api/report/:id', (req, res) => {
  const { id } = req.params
  const report = reports.get(id)

  if (!report) {
    return res.status(404).json({ error: 'Report not found' })
  }

  res.json(report)
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
