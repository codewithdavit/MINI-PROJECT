# FastAPI ML Service for Spam SMS Detection
# This service loads the trained model and provides prediction endpoints

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import os
from typing import Dict

# Initialize FastAPI app
app = FastAPI(
    title="Spam SMS Detection API",
    description="ML service to predict if SMS messages are spam or ham",
    version="1.0.0"
)

# Global variable to store the loaded model
model = None

class SMSRequest(BaseModel):
    """
    Request model for SMS prediction
    """
    message: str
    
    class Config:
        schema_extra = {
            "example": {
                "message": "Congratulations! You've won a $1000 gift card! Click here now!"
            }
        }

class SMSResponse(BaseModel):
    """
    Response model for SMS prediction
    """
    message: str
    prediction: str
    confidence: float
    
    class Config:
        schema_extra = {
            "example": {
                "message": "Congratulations! You've won a $1000 gift card!",
                "prediction": "spam",
                "confidence": 0.95
            }
        }

def load_model():
    """
    Load the trained ML model from pickle file
    This function is called when the server starts
    """
    global model
    model_path = "spam_model.pkl"
    
    try:
        if os.path.exists(model_path):
            model = joblib.load(model_path)
            print("✅ Model loaded successfully!")
            return True
        else:
            print("❌ Model file not found! Please copy 'spam_model.pkl' to this folder.")
            print("💡 Run the training script first: python train_model.py")
            return False
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        return False

@app.on_event("startup")
async def startup_event():
    """
    This runs when the FastAPI server starts
    It loads the ML model into memory
    """
    print("🚀 Starting Spam SMS Detection API...")
    success = load_model()
    if not success:
        print("⚠️  Server started but model is not loaded!")

@app.get("/")
async def root():
    """
    Root endpoint - shows basic API info
    """
    return {
        "message": "Spam SMS Detection API",
        "status": "running",
        "model_loaded": model is not None,
        "endpoints": {
            "predict": "/predict",
            "health": "/health",
            "docs": "/docs"
        }
    }

@app.get("/health")
async def health_check():
    """
    Health check endpoint
    Returns the status of the API and model
    """
    return {
        "status": "healthy" if model is not None else "unhealthy",
        "model_loaded": model is not None,
        "message": "API is running" if model is not None else "Model not loaded"
    }

@app.post("/predict", response_model=SMSResponse)
async def predict_sms(request: SMSRequest) -> SMSResponse:
    """
    Main prediction endpoint
    Takes an SMS message and returns spam/ham prediction
    """
    
    # Check if model is loaded
    if model is None:
        raise HTTPException(
            status_code=503,
            detail="ML model not loaded. Please check server logs."
        )
    
    # Validate input
    if not request.message or not request.message.strip():
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty"
        )
    
    try:
        # Clean the message
        message = request.message.strip()
        
        # Make prediction using the loaded model
        # The model pipeline includes TF-IDF + Naive Bayes
        prediction = model.predict([message])[0]
        
        # Get prediction probabilities for confidence score
        prediction_proba = model.predict_proba([message])[0]
        
        # Convert prediction to readable format
        # 0 = ham, 1 = spam
        prediction_label = "spam" if prediction == 1 else "ham"
        
        # Confidence is the probability of the predicted class
        confidence = float(max(prediction_proba))
        
        print(f"📩 Prediction: '{message[:50]}...' → {prediction_label} (confidence: {confidence:.2f})")
        
        return SMSResponse(
            message=message,
            prediction=prediction_label,
            confidence=confidence
        )
        
    except Exception as e:
        print(f"❌ Prediction error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )

@app.get("/model-info")
async def model_info():
    """
    Returns information about the loaded model
    """
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    try:
        # Get model components info
        pipeline_steps = list(model.named_steps.keys())
        
        return {
            "model_type": "Scikit-learn Pipeline",
            "pipeline_steps": pipeline_steps,
            "tfidf_features": model.named_steps['tfidf'].max_features,
            "classifier": str(type(model.named_steps['classifier']).__name__),
            "status": "loaded"
        }
    except Exception as e:
        return {"error": str(e)}

# Test endpoint for development
@app.post("/test")
async def test_prediction():
    """
    Test endpoint with sample messages
    """
    if model is None:
        return {"error": "Model not loaded"}
    
    test_messages = [
        "How are you doing today?",  # Should be ham
        "FREE! Win $1000 now! Click here!"  # Should be spam
    ]
    
    results = []
    for msg in test_messages:
        prediction = model.predict([msg])[0]
        prediction_label = "spam" if prediction == 1 else "ham"
        results.append({
            "message": msg,
            "prediction": prediction_label
        })
    
    return {"test_results": results}

if __name__ == "__main__":
    import uvicorn
    
    print("🚀 Starting FastAPI server...")
    print("📡 API will be available at: http://localhost:8000")
    print("📚 API docs at: http://localhost:8000/docs")
    
    # Run the server
    uvicorn.run(app, host="0.0.0.0", port=8000)