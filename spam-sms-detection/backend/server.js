// Express Backend Server for Spam SMS Detection
// This server connects the React frontend, FastAPI ML service, and MongoDB

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow cross-origin requests from React
app.use(express.json()); // Parse JSON request bodies

// MongoDB Connection
const connectDB = async () => {
    try {
        // MongoDB connection string - change this for your setup
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spam_detection';
        
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        process.exit(1);
    }
};

// Prediction Schema for MongoDB
const predictionSchema = new mongoose.Schema({
    message: {
        type: String,
        required: true,
        trim: true
    },
    prediction: {
        type: String,
        required: true,
        enum: ['spam', 'ham']
    },
    confidence: {
        type: Number,
        required: true,
        min: 0,
        max: 1
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

// Create Prediction model
const Prediction = mongoose.model('Prediction', predictionSchema);

// FastAPI ML service URL
const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

// Routes

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'healthy',
        server: 'Express Backend',
        database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
        timestamp: new Date()
    });
});

// Main prediction endpoint
app.post('/api/predict', async (req, res) => {
    try {
        const { message } = req.body;
        
        // Validate input
        if (!message || !message.trim()) {
            return res.status(400).json({
                error: 'Message is required and cannot be empty'
            });
        }

        console.log(`📩 Received prediction request: "${message.substring(0, 50)}..."`);

        // Call FastAPI ML service
        const mlResponse = await axios.post(`${ML_SERVICE_URL}/predict`, {
            message: message.trim()
        });

        const { prediction, confidence } = mlResponse.data;

        // Save prediction to MongoDB
        const newPrediction = new Prediction({
            message: message.trim(),
            prediction,
            confidence
        });

        await newPrediction.save();
        
        console.log(`✅ Prediction saved: ${prediction} (confidence: ${confidence.toFixed(2)})`);

        // Return result to frontend
        res.json({
            success: true,
            message: message.trim(),
            prediction,
            confidence,
            timestamp: newPrediction.timestamp,
            id: newPrediction._id
        });

    } catch (error) {
        console.error('❌ Prediction error:', error.message);
        
        if (error.code === 'ECONNREFUSED') {
            return res.status(503).json({
                error: 'ML service is not available. Please start the FastAPI service.',
                details: 'Run: python main.py in the ml-service folder'
            });
        }

        res.status(500).json({
            error: 'Prediction failed',
            details: error.message
        });
    }
});

// Get prediction history
app.get('/api/history', async (req, res) => {
    try {
        // Get query parameters for pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Get predictions from database, sorted by newest first
        const predictions = await Prediction.find()
            .sort({ timestamp: -1 })
            .skip(skip)
            .limit(limit);

        // Get total count for pagination info
        const total = await Prediction.countDocuments();

        console.log(`📋 Retrieved ${predictions.length} predictions (page ${page})`);

        res.json({
            success: true,
            predictions,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
                hasNext: skip + predictions.length < total,
                hasPrev: page > 1
            }
        });

    } catch (error) {
        console.error('❌ Error retrieving history:', error.message);
        res.status(500).json({
            error: 'Failed to retrieve prediction history',
            details: error.message
        });
    }
});

// Get dashboard statistics
app.get('/api/dashboard', async (req, res) => {
    try {
        // Get total predictions count
        const totalPredictions = await Prediction.countDocuments();
        
        // Get spam count
        const spamCount = await Prediction.countDocuments({ prediction: 'spam' });
        
        // Get ham count
        const hamCount = await Prediction.countDocuments({ prediction: 'ham' });
        
        // Get recent predictions (last 7 days)
        const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const recentPredictions = await Prediction.countDocuments({
            timestamp: { $gte: sevenDaysAgo }
        });

        // Calculate percentages
        const spamPercentage = totalPredictions > 0 ? (spamCount / totalPredictions) * 100 : 0;
        const hamPercentage = totalPredictions > 0 ? (hamCount / totalPredictions) * 100 : 0;

        console.log(`📊 Dashboard stats: ${totalPredictions} total, ${spamCount} spam, ${hamCount} ham`);

        res.json({
            success: true,
            statistics: {
                total: totalPredictions,
                spam: spamCount,
                ham: hamCount,
                recentPredictions,
                percentages: {
                    spam: Math.round(spamPercentage * 100) / 100,
                    ham: Math.round(hamPercentage * 100) / 100
                }
            },
            // Mock model accuracy (in real project, this would come from training results)
            modelInfo: {
                accuracy: 96.8,
                precision: 97.2,
                recall: 96.5,
                f1Score: 96.8,
                trainingDate: '2024-01-15',
                modelType: 'TF-IDF + Multinomial Naive Bayes'
            }
        });

    } catch (error) {
        console.error('❌ Error retrieving dashboard data:', error.message);
        res.status(500).json({
            error: 'Failed to retrieve dashboard statistics',
            details: error.message
        });
    }
});

// Delete all predictions (for testing)
app.delete('/api/predictions', async (req, res) => {
    try {
        const result = await Prediction.deleteMany({});
        console.log(`🗑️  Deleted ${result.deletedCount} predictions`);
        
        res.json({
            success: true,
            message: `Deleted ${result.deletedCount} predictions`,
            deletedCount: result.deletedCount
        });
    } catch (error) {
        console.error('❌ Error deleting predictions:', error.message);
        res.status(500).json({
            error: 'Failed to delete predictions',
            details: error.message
        });
    }
});

// Test endpoint to verify ML service connection
app.get('/api/test-ml', async (req, res) => {
    try {
        const response = await axios.get(`${ML_SERVICE_URL}/health`);
        res.json({
            success: true,
            mlService: response.data,
            connection: 'OK'
        });
    } catch (error) {
        res.status(503).json({
            success: false,
            error: 'Cannot connect to ML service',
            details: error.message,
            suggestion: 'Make sure FastAPI service is running on port 8000'
        });
    }
});

// ── Chatbot via Ollama ────────────────────────────────────────────────────────
// Ollama must be running locally: https://ollama.com
// Install a model first, e.g.:  ollama pull llama3.2
// Set OLLAMA_MODEL env var to override the default model name.
const OLLAMA_URL   = process.env.OLLAMA_URL   || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama3.2';

// System prompt scoped to cybersecurity / spam topics
const SYSTEM_PROMPT = `You are SpamShield Assistant, a helpful cybersecurity assistant embedded in the SpamShield AI application.
You help users understand spam SMS messages, phishing attacks, and online safety.
Keep answers concise (under 150 words), friendly, and factual.
If a question is unrelated to spam, SMS, cybersecurity, or online safety, politely redirect the user to those topics.
Never ask for or encourage sharing passwords, OTPs, or personal information.`;

app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    if (!message || !message.trim()) {
        return res.status(400).json({ error: 'Message cannot be empty.' });
    }

    try {
        // Call Ollama's local REST API
        const ollamaResponse = await axios.post(
            `${OLLAMA_URL}/api/generate`,
            {
                model:  OLLAMA_MODEL,
                prompt: `${SYSTEM_PROMPT}\n\nUser: ${message.trim()}\nAssistant:`,
                stream: false
            },
            { timeout: 60000 }  // Ollama can be slow on first run
        );

        const reply = ollamaResponse.data?.response?.trim();

        if (!reply) {
            return res.status(500).json({ error: 'Ollama returned an empty response.' });
        }

        console.log(`💬 Chat: "${message.substring(0, 40)}..." → ${reply.substring(0, 60)}...`);

        res.json({ success: true, message: reply });

    } catch (error) {
        console.error('❌ Chat error:', error.message);

        if (error.code === 'ECONNREFUSED') {
            return res.status(503).json({
                error: 'Ollama is not running. Start it with: ollama serve',
                details: `Tried to connect to ${OLLAMA_URL}`
            });
        }

        if (error.response?.status === 404) {
            return res.status(503).json({
                error: `Model "${OLLAMA_MODEL}" not found. Run: ollama pull ${OLLAMA_MODEL}`,
                details: error.response?.data
            });
        }

        res.status(500).json({
            error: 'Chat request failed.',
            details: error.message
        });
    }
});

// Start server
const startServer = async () => {
    try {
        // Connect to MongoDB first
        await connectDB();
        
        // Start Express server
        app.listen(PORT, () => {
            console.log('🚀 Express Backend Server Started');
            console.log('='.repeat(50));
            console.log(`📡 Server running on: http://localhost:${PORT}`);
            console.log(`🗄️  Database: Connected to MongoDB`);
            console.log(`🤖 ML Service: ${ML_SERVICE_URL}`);
            console.log('');
            console.log('📍 Available Endpoints:');
            console.log(`   POST http://localhost:${PORT}/api/predict`);
            console.log(`   GET  http://localhost:${PORT}/api/history`);
            console.log(`   GET  http://localhost:${PORT}/api/dashboard`);
            console.log(`   GET  http://localhost:${PORT}/api/health`);
            console.log('='.repeat(50));
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

// Handle server shutdown gracefully
process.on('SIGINT', async () => {
    console.log('\n🛑 Shutting down server...');
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);
});

// Start the server
startServer();