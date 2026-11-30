# Spam SMS Detection - Model Training Script
# This script trains a machine learning model to classify SMS messages as Spam or Ham

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, StratifiedKFold
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix, classification_report
import joblib
import os

def load_and_prepare_data():
    """
    Load the SMS Spam Collection dataset and prepare it for training
    
    The dataset should be in CSV format with columns:
    - v1: label (ham or spam)
    - v2: message (the SMS text)
    """
    print("Loading SMS Spam Collection dataset...")
    
    # Check if dataset exists
    if not os.path.exists('spam_data.csv'):
        print("\n❌ ERROR: Dataset not found!")
        print("\n📁 Please download the SMS Spam Collection dataset:")
        print("1. Go to: https://www.kaggle.com/datasets/uciml/sms-spam-collection-dataset")
        print("   OR: https://archive.ics.uci.edu/ml/datasets/sms+spam+collection")
        print("2. Download the 'spam.csv' file")
        print("3. Rename it to 'spam_data.csv'")
        print("4. Place it in the 'ml-model/' folder")
        print("5. Run this script again")
        return None, None
    
    # Load the dataset
    try:
        # The dataset has columns: v1 (label), v2 (message), and some unnamed columns
        df = pd.read_csv('spam_data.csv', encoding='latin-1')
        
        # Keep only the first two columns and rename them
        df = df[['v1', 'v2']]
        df.columns = ['label', 'message']
        
        # Convert labels: 'ham' -> 0, 'spam' -> 1
        df['label'] = df['label'].map({'ham': 0, 'spam': 1})
        
        print(f"✅ Dataset loaded successfully!")
        print(f"📊 Total messages: {len(df)}")
        print(f"📧 Ham messages: {len(df[df['label'] == 0])}")
        print(f"🚨 Spam messages: {len(df[df['label'] == 1])}")
        
        return df['message'], df['label']
        
    except Exception as e:
        print(f"❌ Error loading dataset: {e}")
        return None, None

def create_ml_pipeline():
    """
    Create a machine learning pipeline with TF-IDF and Naive Bayes
    
    TF-IDF (Term Frequency-Inverse Document Frequency):
    - Converts text messages into numerical features
    - Gives higher weight to words that are frequent in a document but rare across all documents
    - Helps identify words that are characteristic of spam vs ham messages
    
    Multinomial Naive Bayes:
    - A probabilistic classifier based on Bayes' theorem
    - Works well with text data and word frequencies
    - Assumes features (words) are independent given the class (spam/ham)
    """
    print("\n🔧 Creating ML pipeline...")
    
    # Create pipeline with TF-IDF vectorizer and Multinomial Naive Bayes
    pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(
            max_features=5000,      # Use top 5000 most frequent words
            stop_words='english',   # Remove common English words (the, and, is, etc.)
            lowercase=True,         # Convert all text to lowercase
            ngram_range=(1, 2)     # Use single words and word pairs
        )),
        ('classifier', MultinomialNB(alpha=1.0))  # Naive Bayes with smoothing
    ])
    
    print("✅ Pipeline created with TF-IDF + Multinomial Naive Bayes")
    return pipeline

def train_and_evaluate_model(messages, labels):
    """
    Train the model and evaluate its performance
    """
    print("\n🎯 Splitting data into training and testing sets...")
    
    # Split data: 80% for training, 20% for testing
    # stratify=labels ensures both sets have similar spam/ham ratios
    # random_state=42 makes results reproducible
    X_train, X_test, y_train, y_test = train_test_split(
        messages, labels, 
        test_size=0.2, 
        stratify=labels, 
        random_state=42
    )
    
    print(f"📚 Training set: {len(X_train)} messages")
    print(f"🧪 Testing set: {len(X_test)} messages")
    
    # Create and train the model
    print("\n🚀 Training the model...")
    model = create_ml_pipeline()
    model.fit(X_train, y_train)
    print("✅ Model training completed!")
    
    # Make predictions on test set
    print("\n📊 Evaluating model performance...")
    y_pred = model.predict(X_test)
    
    # Calculate performance metrics
    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred)
    recall = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    
    print("\n" + "="*50)
    print("📈 MODEL PERFORMANCE RESULTS")
    print("="*50)
    print(f"🎯 Accuracy:  {accuracy:.4f} ({accuracy*100:.2f}%)")
    print(f"🎯 Precision: {precision:.4f} ({precision*100:.2f}%)")
    print(f"🎯 Recall:    {recall:.4f} ({recall*100:.2f}%)")
    print(f"🎯 F1-Score:  {f1:.4f} ({f1*100:.2f}%)")
    
    # Show confusion matrix
    cm = confusion_matrix(y_test, y_pred)
    print(f"\n📋 Confusion Matrix:")
    print(f"                Predicted")
    print(f"Actual     Ham    Spam")
    print(f"Ham      {cm[0][0]:4d}    {cm[0][1]:4d}")
    print(f"Spam     {cm[1][0]:4d}    {cm[1][1]:4d}")
    
    # Detailed classification report
    print(f"\n📑 Detailed Classification Report:")
    print(classification_report(y_test, y_pred, target_names=['Ham', 'Spam']))
    
    return model

def save_model(model):
    """
    Save the trained model pipeline to a file
    """
    print("\n💾 Saving trained model...")
    
    try:
        joblib.dump(model, 'spam_model.pkl')
        print("✅ Model saved as 'spam_model.pkl'")
        print("📦 This file contains the complete pipeline (TF-IDF + Naive Bayes)")
        
        # Verify the saved model
        file_size = os.path.getsize('spam_model.pkl') / 1024 / 1024  # Size in MB
        print(f"📏 File size: {file_size:.2f} MB")
        
    except Exception as e:
        print(f"❌ Error saving model: {e}")

def main():
    """
    Main function that orchestrates the entire training process
    """
    print("🚀 Starting Spam SMS Detection Model Training")
    print("="*50)
    
    # Step 1: Load and prepare the data
    messages, labels = load_and_prepare_data()
    if messages is None:
        return
    
    # Step 2: Train and evaluate the model
    model = train_and_evaluate_model(messages, labels)
    
    # Step 3: Save the trained model
    save_model(model)
    
    print("\n🎉 Training completed successfully!")
    print("📁 Next: Use 'spam_model.pkl' in the FastAPI service")
    print("="*50)

if __name__ == "__main__":
    main()