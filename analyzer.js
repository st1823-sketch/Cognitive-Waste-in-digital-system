import { chromium } from 'playwright'

/**
 * Analyzes a website for cognitive waste
 */
export async function analyzeWebsite(url) {
  let browser = null
  try {
    browser = await chromium.launch({ headless: true })
    const page = await browser.newPage()
    
    // Set viewport
    await page.setViewportSize({ width: 1920, height: 1080 })
    
    // Navigate to URL
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 })
    
    // Wait for page to stabilize
    await page.waitForTimeout(2000)

    // Extract cognitive waste signals
    const signals = await extractCognitiveSignals(page)
    
    // Calculate cognitive waste score
    const score = calculateCognitiveWasteScore(signals)
    
    // Generate insights
    const insights = generateInsights(signals, score)
    
    // Take screenshot
    const screenshot = await page.screenshot({ type: 'png', fullPage: false })
    const screenshotBase64 = screenshot.toString('base64')

    await browser.close()

    return {
      score: Math.round(score),
      factors: {
        clickComplexity: Math.round(signals.clickComplexity),
        visualOverload: Math.round(signals.visualOverload),
        choiceFatigue: Math.round(signals.choiceFatigue),
        navigationConfusion: Math.round(signals.navigationConfusion),
        inconsistency: Math.round(signals.inconsistency),
      },
      insights,
      screenshot: `data:image/png;base64,${screenshotBase64}`,
    }
  } catch (error) {
    if (browser) await browser.close()
    throw new Error(`Failed to analyze website: ${error.message}`)
  }
}

/**
 * Extracts cognitive waste signals from the page
 */
async function extractCognitiveSignals(page) {
  // Extract DOM metrics
  const metrics = await page.evaluate(() => {
    // Count interactive elements
    const buttons = document.querySelectorAll('button, a[href], input[type="submit"], input[type="button"]').length
    const inputs = document.querySelectorAll('input, select, textarea').length
    const links = document.querySelectorAll('a[href]').length
    
    // Count navigation elements
    const navElements = document.querySelectorAll('nav a, nav button, .menu a, .menu button').length
    const menus = document.querySelectorAll('nav, .menu, .navigation').length
    
    // Measure visual density
    const allElements = document.querySelectorAll('*').length
    const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, div').length
    const images = document.querySelectorAll('img').length
    
    // Calculate viewport dimensions
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    
    // Count elements in viewport
    const viewportElements = Array.from(document.querySelectorAll('*')).filter(el => {
      const rect = el.getBoundingClientRect()
      return rect.top >= 0 && rect.left >= 0 && 
             rect.bottom <= viewportHeight && rect.right <= viewportWidth
    }).length
    
    // Measure text density
    const textContent = document.body.innerText || ''
    const wordCount = textContent.split(/\s+/).filter(w => w.length > 0).length
    
    // Count forms
    const forms = document.querySelectorAll('form').length
    const formFields = document.querySelectorAll('form input, form select, form textarea').length
    
    // Detect menu depth (simplified)
    const menuDepth = Math.max(
      ...Array.from(document.querySelectorAll('nav ul, .menu ul')).map(ul => {
        let depth = 0
        let current = ul
        while (current) {
          depth++
          current = current.querySelector('ul')
        }
        return depth
      }),
      1
    )

    return {
      buttons,
      inputs,
      links,
      navElements,
      menus,
      allElements,
      textElements,
      images,
      viewportWidth,
      viewportHeight,
      viewportElements,
      wordCount,
      forms,
      formFields,
      menuDepth,
    }
  })

  // Calculate cognitive waste factors
  
  // 1. Click Complexity (0-100)
  // Based on number of interactive elements and navigation depth
  const totalInteractive = metrics.buttons + metrics.links + metrics.inputs
  const clickComplexity = Math.min(100, 
    (totalInteractive / 50) * 30 + // Base complexity from interactive elements
    (metrics.menuDepth / 5) * 40 + // Navigation depth penalty
    (metrics.formFields / 10) * 30 // Form complexity
  )

  // 2. Visual Overload (0-100)
  // Based on elements per viewport and text density
  const elementsPerViewport = metrics.viewportElements / ((metrics.viewportWidth * metrics.viewportHeight) / 10000)
  const textDensity = metrics.wordCount / 100
  const visualOverload = Math.min(100,
    (elementsPerViewport / 5) * 40 + // Element density
    (textDensity / 10) * 30 + // Text density
    (metrics.images / 20) * 30 // Image overload
  )

  // 3. Choice Fatigue (0-100)
  // Based on number of options/buttons in viewport
  const buttonsInViewport = Math.min(metrics.buttons, 30) // Cap at 30
  const choiceFatigue = Math.min(100,
    (buttonsInViewport / 15) * 50 + // Too many buttons
    (metrics.links / 30) * 30 + // Too many links
    (metrics.menus / 3) * 20 // Multiple menus
  )

  // 4. Navigation Confusion (0-100)
  // Based on navigation structure and depth
  const navigationConfusion = Math.min(100,
    (metrics.menuDepth / 4) * 40 + // Deep navigation
    (metrics.navElements / 20) * 30 + // Too many nav items
    (metrics.menus > 2 ? 30 : 0) // Multiple navigation systems
  )

  // 5. Inconsistency (0-100)
  // This is harder to measure automatically, so we use heuristics
  const buttonStyles = await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'))
    const styles = buttons.map(btn => {
      const computed = window.getComputedStyle(btn)
      return {
        bgColor: computed.backgroundColor,
        color: computed.color,
        borderRadius: computed.borderRadius,
        padding: computed.padding,
      }
    })
    return styles
  })

  // Count unique button styles (simplified inconsistency measure)
  const uniqueStyles = new Set(
    buttonStyles.map(s => `${s.bgColor}-${s.color}-${s.borderRadius}`)
  ).size
  const inconsistency = Math.min(100,
    (uniqueStyles / Math.max(metrics.buttons, 1)) * 50 + // Style inconsistency
    (metrics.menus > 1 ? 30 : 0) + // Multiple menu types
    (metrics.forms > 3 ? 20 : 0) // Multiple form styles
  )

  return {
    clickComplexity,
    visualOverload,
    choiceFatigue,
    navigationConfusion,
    inconsistency,
    rawMetrics: metrics,
  }
}

/**
 * Calculates the overall cognitive waste score
 */
function calculateCognitiveWasteScore(signals) {
  // Weighted formula as specified
  const score = 
    0.25 * signals.clickComplexity +
    0.20 * signals.visualOverload +
    0.20 * signals.choiceFatigue +
    0.20 * signals.navigationConfusion +
    0.15 * signals.inconsistency

  return Math.min(100, Math.max(0, score))
}

/**
 * Generates actionable insights based on the analysis
 */
function generateInsights(signals, score) {
  const insights = []

  if (signals.clickComplexity > 60) {
    insights.push(
      `High click complexity detected. Consider reducing the number of steps required for key actions.`
    )
  }

  if (signals.visualOverload > 60) {
    insights.push(
      `Visual overload identified. Too many elements compete for attention. Consider improving visual hierarchy and whitespace.`
    )
  }

  if (signals.choiceFatigue > 60) {
    insights.push(
      `Choice fatigue detected. Too many options may cause decision paralysis. Consider reducing button/option count and prioritizing key actions.`
    )
  }

  if (signals.navigationConfusion > 60) {
    insights.push(
      `Navigation confusion identified. Menu structure may be too deep or complex. Consider flattening navigation hierarchy.`
    )
  }

  if (signals.inconsistency > 60) {
    insights.push(
      `Inconsistency detected across UI elements. Consider standardizing button styles, menu patterns, and layout structures.`
    )
  }

  // Add general insights if score is high
  if (score > 70) {
    insights.push(
      `Overall cognitive waste is high. Focus on simplifying user flows and reducing mental effort required.`
    )
  } else if (score < 40) {
    insights.push(
      `Website shows good cognitive optimization. Continue maintaining clean, intuitive design patterns.`
    )
  }

  // Ensure we have at least some insights
  if (insights.length === 0) {
    insights.push(
      `Website shows moderate cognitive load. Consider incremental improvements to reduce friction.`
    )
  }

  return insights.slice(0, 5) // Limit to top 5 insights
}

/**
 * Compares two websites
 */
export async function compareWebsites(urlA, urlB) {
  const [analysisA, analysisB] = await Promise.all([
    analyzeWebsite(urlA),
    analyzeWebsite(urlB),
  ])

  const winner = analysisA.score < analysisB.score ? 'A' : 'B'
  const improvement = Math.abs(
    ((analysisA.score - analysisB.score) / Math.max(analysisA.score, analysisB.score)) * 100
  )

  return {
    siteA: {
      url: urlA,
      score: analysisA.score,
      ...analysisA.factors,
    },
    siteB: {
      url: urlB,
      score: analysisB.score,
      ...analysisB.factors,
    },
    winner,
    improvement: Math.round(improvement),
  }
}
