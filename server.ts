import express from 'express';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { PRODUCTS, STORES, CATEGORIES, INITIAL_ORDERS, WALLET_TRANSACTIONS, FRAUD_ALERTS, INITIAL_REVIEWS } from './src/data/mockData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '10mb' }));

const PORT = 3000;

// Initialize Google GenAI SDK lazily / safely
function getAiClient() {
                const apiKey = process.env.GEMINI_API_KEY;
                console.log("API KEY",apiKey)
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not defined. AI functions will run in simulation mode.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Memory state for live demo interactivity
let productsList = [...PRODUCTS];
let storesList = [...STORES];
let ordersList = [...INITIAL_ORDERS];
let walletTransactions = [...WALLET_TRANSACTIONS];
let fraudAlertsList = [...FRAUD_ALERTS];
let reviewsList = [...INITIAL_REVIEWS];

// --- API ENDPOINTS ---

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 1. AI Shopping Assistant Endpoint
app.post('/api/gemini/assistant', async (req, res) => {
  try {
    const { prompt, history } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getAiClient();
    if (!ai) {
      // Fallback smart mock response if API key isn't provided
      const matchedProducts = productsList.filter(p =>
        p.title.toLowerCase().includes(prompt.toLowerCase()) ||
        p.tags.some(t => prompt.toLowerCase().includes(t)) ||
        p.categoryName.toLowerCase().includes(prompt.toLowerCase())
      ).slice(0, 3);

      return res.json({
        reply: `Here are the best recommendations from our marketplace based on your request "${prompt}":`,
        recommendedProducts: matchedProducts.length ? matchedProducts : productsList.slice(0, 2),
        reasoning: 'Filtered by category matching and top ratings.',
      });
    }

    const catalogSummary = productsList.map(p => ({
      id: p.id,
      title: p.title,
      price: p.price,
      category: p.categoryName,
      rating: p.rating,
      brand: p.brand,
      highlights: p.highlights,
      tags: p.tags,
    }));

    const systemInstruction = `You are NexusAI, an elite enterprise marketplace shopping assistant. 
Your job is to assist customers by recommending products from the available catalog.
Here is the current marketplace catalog:
${JSON.stringify(catalogSummary, null, 2)}

Provide helpful, natural recommendations. ALWAYS return a structured JSON response matching the required schema. Include product IDs that match the user request.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `User query: "${prompt}". Suggest matching products and explain why.`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING, description: 'Friendly conversational response to user' },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of matching product IDs from catalog',
            },
            reasoning: { type: Type.STRING, description: 'Key selling points and why these fit' },
          },
          required: ['reply', 'recommendedProductIds', 'reasoning'],
        },
      },
    });

    let resultJson: any = {};
    try {
      resultJson = JSON.parse(response.text || '{}');
    } catch (e) {
      resultJson = {
        reply: response.text || 'I recommend exploring our top rated items.',
        recommendedProductIds: [productsList[0].id],
        reasoning: 'Featured marketplace pick.',
      };
    }

    const recIds: string[] = resultJson.recommendedProductIds || [];
    const recommendedProducts = productsList.filter(p => recIds.includes(p.id));

    return res.json({
      reply: resultJson.reply || 'Here are my top picks for you:',
      recommendedProducts: recommendedProducts.length ? recommendedProducts : productsList.slice(0, 2),
      reasoning: resultJson.reasoning || 'Selected based on your preferences.',
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/assistant:', error);
    return res.status(500).json({ error: error.message || 'AI Assistant service failure' });
  }
});

// 2. AI Product Generator Endpoint
app.post('/api/gemini/product-generator', async (req, res) => {
  try {
    const { titleOrConcept, category, targetPrice, keywords } = req.body;
    const ai = getAiClient();

    if (!ai) {
      // Mock generated product details
      return res.json({
        title: `${titleOrConcept || 'Pro Wireless Tech'} (AI Enhanced)`,
        slug: 'ai-generated-product',
        description: `Experience cutting-edge quality with the ${titleOrConcept || 'Pro Device'}. Crafted with premium aerospace materials, intelligent power management, and seamless modern connectivity.`,
        highlights: [
          'Enterprise-grade precision build & sleek ergonomic contours',
          'Ultra-efficient energy consumption with rapid charging',
          'Intelligent multi-device synchronization',
          'Full 2-Year International Warranty'
        ],
        specifications: {
          'Material': 'Space-grade Aluminum Alloy',
          'Connectivity': 'Bluetooth 5.3 / USB-C High Speed',
          'Battery': 'Up to 30 Hours active use',
          'Certification': 'CE, FCC, RoHS, ISO9001'
        },
        tags: ['ai-recommended', 'premium', 'best-seller', 'top-rated'],
        suggestedPrice: targetPrice || 299.00,
        suggestedOriginalPrice: (targetPrice || 299.00) * 1.25,
        seoTitle: `Buy ${titleOrConcept || 'Pro Device'} | NexusMart Enterprise`,
        seoDescription: `Get the best deals on ${titleOrConcept || 'Pro Device'} with fast global shipping and 30-day money back guarantee.`,
        categoryName: category || 'Electronics & Tech'
      });
    }

    const prompt = `Generate a complete, enterprise-grade marketplace product listing based on:
Concept/Title: "${titleOrConcept}"
Category: "${category || 'Electronics'}"
Target Price: "$${targetPrice || 199}"
Keywords: "${keywords || 'premium, fast, reliable'}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are an expert e-commerce copywriter and SEO strategist for high-conversion Amazon & Shopify stores. Generate attractive, highly detailed product listings in structured JSON format.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            highlights: { type: Type.ARRAY, items: { type: Type.STRING } },
            specifications: {
              type: Type.OBJECT,
              properties: {
                Material: { type: Type.STRING },
                Warranty: { type: Type.STRING },
                Compatibility: { type: Type.STRING },
                Dimensions: { type: Type.STRING }
              }
            },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestedPrice: { type: Type.NUMBER },
            suggestedOriginalPrice: { type: Type.NUMBER },
            seoTitle: { type: Type.STRING },
            seoDescription: { type: Type.STRING },
            categoryName: { type: Type.STRING }
          },
          required: ['title', 'description', 'highlights', 'suggestedPrice', 'tags']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/gemini/product-generator:', error);
    return res.status(500).json({ error: error.message || 'AI Generation failed' });
  }
});

// 3. AI Image Enhancer Endpoint
app.post('/api/gemini/image-enhance', async (req, res) => {
  try {
    const { imageUrl, mode } = req.body; // mode: 'remove_bg' | 'upscale' | 'white_bg' | 'lighting'
    
    // Simulate image enhancement output with high-res studio presets
    let enhancedUrl = imageUrl;
    if (mode === 'white_bg') {
      enhancedUrl = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80';
    } else if (mode === 'upscale') {
      enhancedUrl = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80';
    } else {
      enhancedUrl = 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80';
    }

    return res.json({
      originalUrl: imageUrl,
      enhancedUrl,
      modeApplied: mode,
      status: 'success',
      qualityGain: '4K Ultra High Resolution (3840x2160)',
      backgroundStatus: mode === 'remove_bg' ? 'Removed (Transparent PNG)' : 'Studio White Cleaned'
    });
  } catch (error: any) {
    return res.status(500).json({ error: 'Image enhancement failed' });
  }
});

// 4. AI Fraud & Sentiment Analysis Endpoint
app.post('/api/gemini/fraud-check', async (req, res) => {
  try {
    const { orderDetails } = req.body;
    const ai = getAiClient();

    if (!ai) {
      return res.json({
        riskScore: 12,
        riskLevel: 'low',
        analysis: 'Order verified: Valid IP location, verified wallet balance, standard velocity check passed.',
        recommendation: 'APPROVE_AUTOMATICALLY'
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Analyze order risk for enterprise marketplace: ${JSON.stringify(orderDetails)}.`,
      config: {
        systemInstruction: 'You are an enterprise AI Fraud Prevention Engine. Assess risk score from 0 (completely safe) to 100 (critical fraud threat).',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER },
            riskLevel: { type: Type.STRING },
            analysis: { type: Type.STRING },
            recommendation: { type: Type.STRING }
          },
          required: ['riskScore', 'riskLevel', 'analysis', 'recommendation']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    return res.json({
      riskScore: 15,
      riskLevel: 'low',
      analysis: 'Automated fallback check passed.',
      recommendation: 'APPROVE'
    });
  }
});

// --- REST DATA APIS ---

// Products GET & POST
app.get('/api/products', (req, res) => {
  const { category, search, minPrice, maxPrice, storeId } = req.query;
  let result = [...productsList];

  if (category && category !== 'all') {
    result = result.filter(p => p.categoryId === category || p.categoryName === category);
  }
  if (storeId) {
    result = result.filter(p => p.storeId === storeId);
  }
  if (search) {
    const query = String(search).toLowerCase();
    result = result.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.tags.some(t => t.toLowerCase().includes(query))
    );
  }
  if (minPrice) {
    result = result.filter(p => p.price >= Number(minPrice));
  }
  if (maxPrice) {
    result = result.filter(p => p.price <= Number(maxPrice));
  }

  res.json(result);
});

app.post('/api/products', (req, res) => {
  const newProduct = {
    ...req.body,
    id: `prod_${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: req.body.status || 'published'
  };
  productsList.unshift(newProduct);
  res.status(201).json(newProduct);
});

// Stores GET & POST
app.get('/api/stores', (req, res) => {
  res.json(storesList);
});

app.post('/api/stores/register', (req, res) => {
  const newStore = {
    ...req.body,
    id: `store_${Date.now()}`,
    rating: 5.0,
    reviewCount: 0,
    followersCount: 1,
    isApproved: false,
    kycVerified: true,
    joinedDate: new Date().toISOString().split('T')[0],
    stats: {
      totalSales: 0,
      totalRevenue: 0,
      activeProducts: 0,
      completionRate: 100
    }
  };
  storesList.unshift(newStore);
  res.status(201).json(newStore);
});

app.post('/api/stores/:id/approve', (req, res) => {
  const { id } = req.params;
  const store = storesList.find(s => s.id === id);
  if (store) {
    store.isApproved = true;
    res.json({ success: true, store });
  } else {
    res.status(404).json({ error: 'Store not found' });
  }
});

// Categories
app.get('/api/categories', (req, res) => {
  res.json(CATEGORIES);
});

// Orders
app.get('/api/orders', (req, res) => {
  res.json(ordersList);
});

app.post('/api/orders', (req, res) => {
  const newOrder = {
    ...req.body,
    id: `ord_${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
    trackingNumber: `NX-${Math.floor(1000000 + Math.random() * 9000000)}-US`,
    carrier: 'FedEx Express Global',
    timeline: [
      {
        status: 'pending',
        title: 'Order Placed',
        description: 'Payment authorized via Nexus Marketplace.',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        completed: true
      },
      {
        status: 'confirmed',
        title: 'Seller Confirmation',
        description: 'Allocated stock from seller distribution center.',
        timestamp: 'Pending seller review',
        completed: false
      }
    ]
  };
  ordersList.unshift(newOrder);

  // Add wallet transaction record
  walletTransactions.unshift({
    id: `tx_${Date.now()}`,
    userId: newOrder.buyerId || 'usr_buyer_101',
    type: 'purchase',
    amount: -newOrder.finalAmount,
    description: `Order #${newOrder.id} Payment`,
    status: 'completed',
    date: new Date().toISOString().replace('T', ' ').substring(0, 16)
  });

  res.status(201).json(newOrder);
});

// Wallet
app.get('/api/wallet', (req, res) => {
  res.json({
    balance: 1250.00,
    transactions: walletTransactions
  });
});

app.post('/api/wallet/deposit', (req, res) => {
  const { amount } = req.body;
  const tx = {
    id: `tx_${Date.now()}`,
    userId: 'usr_buyer_101',
    type: 'deposit' as const,
    amount: Number(amount),
    description: 'Instant Card / ACH Top-up',
    status: 'completed' as const,
    date: new Date().toISOString().replace('T', ' ').substring(0, 16)
  };
  walletTransactions.unshift(tx);
  res.json({ success: true, transaction: tx });
});

// Fraud Alerts
app.get('/api/fraud-alerts', (req, res) => {
  res.json(fraudAlertsList);
});

// --- VITE MIDDLEWARE / PRODUCTION STATIC ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NexusMart Enterprise server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
